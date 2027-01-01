import { radius } from "@ajrak/theme";
/**
 * AjrakListPage — a whole list page: page header, filter bar, data grid, bulk
 * actions, and the empty, no-results, loading and error states in between.
 *
 * It wires the pieces the way most admin lists need them: the filter bar shows the
 * result count, the bulk action bar appears on selection and resets when filters
 * change, "No results" offers to clear the filters, and Export downloads the
 * filtered rows as CSV (or calls your `onExport` for server-side exports).
 *
 * Data stays yours: pass the rows to show (already filtered, client- or server-side)
 * and handle the callbacks.
 *
 * @example
 * ```tsx
 * const filters = useFilterParams(FILTERS);
 * <AjrakListPage
 *   title="Invoices"
 *   primaryAction={<AjrakButton variant="contained">New invoice</AjrakButton>}
 *   filterBar={{ filters: FILTERS, values: filters.values, onValuesChange: filters.setValues,
 *                search: filters.search, onSearchChange: filters.setSearch, onClearAll: filters.clear }}
 *   rows={visibleRows}
 *   columns={columns}
 *   noun={["invoice", "invoices"]}
 *   bulkActions={(ids) => <AjrakButton onClick={() => archive(ids)}>Archive</AjrakButton>}
 * />
 * ```
 */

import { AjrakButton, AjrakEmptyState, type AjrakMenuItem } from "@ajrak/components";
import {
  AjrakBulkActionBar,
  AjrakDatagrid,
  type AjrakDatagridProps,
  emptySelection,
  getSelectedCount,
} from "@ajrak/datagrid";
import { spacing } from "@ajrak/design-tokens";
import Download from "@ajrak/icons/Download";
import { AjrakPageHeader, type AjrakPageHeaderProps } from "@ajrak/layout";
import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import {
  type GridColDef,
  type GridRowId,
  type GridRowSelectionModel,
  type GridValidRowModel,
  useGridApiRef,
} from "@mui/x-data-grid";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { AjrakFilterBar, type AjrakFilterBarProps } from "../AjrakFilterBar";

export interface AjrakListPageProps<R extends GridValidRowModel = GridValidRowModel> {
  /** Page title. */
  title: ReactNode;
  /** One line under the title. */
  description?: ReactNode;
  /** The main action, e.g. "New invoice". Shown in the header and in the first-run empty state. */
  primaryAction?: ReactNode;
  /** Any other `AjrakPageHeader` props: breadcrumbs, tabs, more actions. */
  headerProps?: Omit<AjrakPageHeaderProps, "title" | "description">;

  /** The filter bar. The page adds the result count. */
  filterBar?: Omit<AjrakFilterBarProps, "resultCount">;

  /** Rows to show, already filtered. */
  rows: readonly R[];
  /** Grid columns. */
  columns: readonly GridColDef<R>[];
  /** All matching rows across pages, when the grid shows one page of a server-side result. */
  totalCount?: number;
  /** Shows the grid's loading state. */
  loading?: boolean;
  /** Any other `AjrakDatagrid` props: paging, row height, `onRowClick`… */
  gridProps?: Omit<AjrakDatagridProps, "rows" | "columns" | "loading" | "apiRef">;

  /** Words for one and several rows. @default ["item", "items"] */
  noun?: [singular: string, plural: string];
  /** Actions for selected rows. Adds checkboxes to the grid. */
  bulkActions?: (selectedIds: GridRowId[], clear: () => void) => ReactNode;
  /** Less common bulk actions, in a "More actions" menu. */
  bulkMoreActions?: (selectedIds: GridRowId[], clear: () => void) => AjrakMenuItem[];
  /** Offer "Select all N" across pages. Your bulk actions then apply to the whole result. */
  onSelectAll?: () => void;

  /** Adds an Export button. `true` downloads the visible rows as CSV; a function handles it yourself. */
  exportable?: boolean | (() => void);
  /** CSV file name without the extension. @default the title, when it's a string */
  exportFileName?: string;

  /** Shown when there are no rows and no search or filter is active. */
  emptyState?: ReactNode;
  /** Replaces the default "No {items} match" state when filters leave nothing. */
  noResultsState?: ReactNode;
  /** Shows an error state instead of the grid. A string becomes the description. */
  error?: ReactNode;
  /** Adds "Try again" to the error state. */
  onRetry?: () => void;

  /** System styles on the root. */
  sx?: SxProps<Theme>;
}

/** A whole list page: header, filters, grid, bulk actions and empty states. */
export function AjrakListPage<R extends GridValidRowModel = GridValidRowModel>({
  title,
  description,
  primaryAction,
  headerProps,
  filterBar,
  rows,
  columns,
  totalCount,
  loading = false,
  gridProps,
  noun = ["item", "items"],
  bulkActions,
  bulkMoreActions,
  onSelectAll,
  exportable = false,
  exportFileName,
  emptyState,
  noResultsState,
  error,
  onRetry,
  sx,
}: Readonly<AjrakListPageProps<R>>) {
  const apiRef = useGridApiRef();
  const [selection, setSelection] = useState<GridRowSelectionModel>(emptySelection);
  const [allSelected, setAllSelected] = useState(false);
  const clear = () => {
    setAllSelected(false);
    setSelection(emptySelection());
  };

  // A selection made under one filter shouldn't silently carry over to another.
  const filterKey = JSON.stringify([filterBar?.values, filterBar?.search]);
  const lastFilterKey = useRef(filterKey);
  useEffect(() => {
    if (lastFilterKey.current !== filterKey) {
      lastFilterKey.current = filterKey;
      setAllSelected(false);
      setSelection(emptySelection());
    }
  }, [filterKey]);

  const selectedIds = useMemo(() => {
    if (selection.type === "include") return [...selection.ids];
    return rows
      .map((r) => (gridProps?.getRowId ? gridProps.getRowId(r) : (r.id as GridRowId)))
      .filter((id) => !selection.ids.has(id));
  }, [selection, rows, gridProps]);
  const count = allSelected
    ? (totalCount ?? rows.length)
    : getSelectedCount(selection, rows.length);

  const filtering =
    !!filterBar &&
    (!!filterBar.search?.trim() ||
      Object.values(filterBar.values).some((v) => (Array.isArray(v) ? v.length > 0 : !!v)));
  const clearFilters = () => {
    if (!filterBar) return;
    if (filterBar.onClearAll) filterBar.onClearAll();
    else {
      filterBar.onValuesChange({});
      filterBar.onSearchChange?.("");
    }
  };

  const doExport = () => {
    if (typeof exportable === "function") return exportable();
    apiRef.current?.exportDataAsCsv({
      fileName: exportFileName ?? (typeof title === "string" ? title : "export"),
    });
  };

  const showEmpty = !loading && !error && rows.length === 0;
  let body: ReactNode;
  if (error) {
    body = (
      <AjrakEmptyState
        variant="error"
        title="Couldn't load this list"
        description={typeof error === "string" ? error : error === true ? undefined : error}
        actions={
          onRetry && (
            <AjrakButton variant="outlined" onClick={onRetry}>
              Try again
            </AjrakButton>
          )
        }
      />
    );
  } else if (showEmpty && filtering) {
    body = noResultsState ?? (
      <AjrakEmptyState
        variant="no-results"
        title={`No ${noun[1]} match`}
        description="Try a different search, or clear the filters."
        actions={
          <AjrakButton variant="outlined" onClick={clearFilters}>
            Clear filters
          </AjrakButton>
        }
      />
    );
  } else if (showEmpty) {
    body = emptyState ?? <AjrakEmptyState title={`No ${noun[1]} yet`} actions={primaryAction} />;
  } else {
    body = (
      <AjrakDatagrid
        {...gridProps}
        apiRef={apiRef}
        rows={rows}
        columns={columns}
        loading={loading}
        checkboxSelection={!!bulkActions || gridProps?.checkboxSelection}
        sx={[
          // Ajrak hides row checkboxes until hover; with bulk actions they must be findable.
          !!bulkActions && {
            "& .MuiDataGrid-row .MuiCheckbox-root, & .MuiDataGrid-columnHeader .MuiCheckbox-root": {
              opacity: 1,
            },
          },
          ...(Array.isArray(gridProps?.sx) ? gridProps.sx : [gridProps?.sx]),
        ]}
        disableRowSelectionOnClick={gridProps?.disableRowSelectionOnClick ?? true}
        rowSelectionModel={selection}
        onRowSelectionModelChange={(m, details) => {
          setAllSelected(false);
          setSelection(m);
          gridProps?.onRowSelectionModelChange?.(m, details);
        }}
      />
    );
  }

  const exportButton = exportable && (
    <AjrakButton
      variant="outlined"
      startIcon={<Download />}
      onClick={doExport}
      disabled={rows.length === 0}
    >
      Export
    </AjrakButton>
  );

  return (
    <Box
      sx={[
        { display: "flex", flexDirection: "column", gap: `${spacing.lg}px`, minWidth: 0 },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <AjrakPageHeader
        {...headerProps}
        title={title}
        description={description}
        actions={
          (exportButton || primaryAction || headerProps?.actions) && (
            <>
              {headerProps?.actions}
              {exportButton}
              {primaryAction}
            </>
          )
        }
      />
      {(filterBar || bulkActions) && (
        <Box
          sx={{ minHeight: 48, display: "flex", flexDirection: "column", justifyContent: "center" }}
        >
          {bulkActions && count > 0 ? (
            <AjrakBulkActionBar
              selectedCount={count}
              totalCount={totalCount}
              onSelectAll={
                onSelectAll &&
                (() => {
                  setAllSelected(true);
                  onSelectAll();
                })
              }
              onClearSelection={clear}
              noun={noun}
              actions={bulkActions(selectedIds, clear)}
              moreActions={bulkMoreActions?.(selectedIds, clear)}
            />
          ) : (
            filterBar && (
              <AjrakFilterBar
                {...filterBar}
                resultCount={loading || error ? undefined : (totalCount ?? rows.length)}
              />
            )
          )}
        </Box>
      )}
      <Box
        sx={
          showEmpty || error
            ? {
                py: `${spacing["3xl"]}px`,
                borderRadius: radius.lg,
                border: "1px solid var(--mui-palette-divider)",
              }
            : { minWidth: 0 }
        }
      >
        {body}
      </Box>
    </Box>
  );
}
