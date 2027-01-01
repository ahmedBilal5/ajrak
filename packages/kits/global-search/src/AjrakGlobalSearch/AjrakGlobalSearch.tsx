import {
  AjrakAutocomplete,
  AjrakButton,
  AjrakCircularProgress,
  AjrakTextField,
} from "@ajrak/components";
import { spacing } from "@ajrak/design-tokens";
import SearchIcon from "@ajrak/icons/Search";
import {
  AjrakCenter,
  AjrakFlex,
  AjrakInline,
  AjrakStack,
  AjrakSurface,
  AjrakText,
} from "@ajrak/primitives";
import { radius } from "@ajrak/theme";
import type { AutocompleteRenderGroupParams, PaperProps } from "@mui/material";
import { InputAdornment, List } from "@mui/material";
import type React from "react";
import {
  createContext,
  forwardRef,
  type HTMLAttributes,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { AjrakGlobalSearchProps, AjrakSearchResponse, AjrakSearchResultRow } from "../types";
import { escapeRegExp, flattenSearchResults, isAbortError } from "../utils";

const EMPTY_CONTEXT = { label: "", type: "" };

interface ViewAllState {
  totalCount: number;
  onViewAll?: () => void;
}

// The listbox slot lives at module level (so MUI doesn't remount it on each
// render) and reads the "View all" state from here instead of a closure.
const ViewAllContext = createContext<ViewAllState>({ totalCount: 0 });

const ListboxSlot = forwardRef<HTMLUListElement, HTMLAttributes<HTMLElement>>(
  function GlobalSearchListboxSlot({ children, ...rest }, ref) {
    const { totalCount, onViewAll } = useContext(ViewAllContext);
    return (
      <AjrakStack sx={{ width: "100%" }}>
        <List
          ref={ref}
          component="ul"
          {...rest}
          sx={{ width: "100%", maxHeight: 420, overflowY: "auto", p: `${spacing.xs}px` }}
        >
          {children}
        </List>
        {onViewAll && (
          <AjrakFlex
            sx={{
              px: `${spacing.xs}px`,
              py: `${spacing.xs}px`,
              borderTop: "1px solid var(--mui-palette-divider)",
            }}
          >
            <AjrakButton
              variant="text"
              size="small"
              onMouseDown={(event) => event.preventDefault()}
              onClick={onViewAll}
            >
              View all results ({totalCount})
            </AjrakButton>
          </AjrakFlex>
        )}
      </AjrakStack>
    );
  },
);

const PaperSlot = forwardRef<HTMLDivElement, PaperProps>(function GlobalSearchPaperSlot(
  { variant: _variant, ...surfaceProps },
  ref,
) {
  return (
    <AjrakSurface
      ref={ref}
      elevation={3}
      sx={{
        width: "100%",
        mt: `${spacing.xs}px`,
        overflow: "hidden",
        borderRadius: radius.lg,
        border: "1px solid var(--mui-palette-divider)",
      }}
      {...surfaceProps}
    />
  );
});

function getOptionLabel(option: AjrakSearchResultRow | string) {
  if (typeof option === "string") return option;
  return option.name ?? "";
}

function renderHighlightedText(text: unknown, search: string) {
  const value = text == null ? "" : String(text);
  if (!search || !value) return value;

  const parts = value.split(new RegExp(`(${escapeRegExp(search)})`, "gi"));
  let matchCount = 0;
  return (
    <>
      {parts.map((part) => {
        if (part.toLowerCase() !== search.toLowerCase()) return part;

        const key = `${part}-${matchCount}`;
        matchCount += 1;
        return (
          <AjrakText
            key={key}
            component="mark"
            textVariant="bodyMd"
            sx={{ fontWeight: 600, color: "inherit", bgcolor: "transparent" }}
          >
            {part}
          </AjrakText>
        );
      })}
    </>
  );
}

function GlobalSearchImpl<Row extends AjrakSearchResultRow>({
  disabled = false,
  config,
  onSearch,
  onClickViewAll,
  context = EMPTY_CONTEXT,
  placeholder = "Search",
  debounceMs = 300,
  onError,
}: Readonly<AjrakGlobalSearchProps<Row>>) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState<AjrakSearchResponse<Row>>();

  // Read the latest callbacks without re-running the search when a parent
  // passes new inline functions or objects on each render.
  const latest = useRef({ onSearch, onError, config, context });
  latest.current = { onSearch, onError, config, context };

  useEffect(() => {
    if (!search) {
      setOpen(false);
      setRows([]);
      setResponseData(undefined);
      setLoading(false);
      return undefined;
    }

    setOpen(true);
    setRows([]);
    setLoading(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      const { onSearch, config, context } = latest.current;
      onSearch(search, { signal: controller.signal })
        .then((data) => {
          if (controller.signal.aborted) return;
          setResponseData(data);
          setRows(flattenSearchResults(data, config, context));
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted || isAbortError(error)) return;
          latest.current.onError?.(error);
          setRows([]);
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, debounceMs);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [debounceMs, search]);

  const totalCount =
    responseData?.totalCount ??
    responseData?.groups.reduce((sum, group) => sum + (group.totalCount ?? 0), 0) ??
    0;

  const countsByType = useMemo(() => {
    const counts = new Map<string, number>();
    responseData?.groups.forEach((group) => {
      counts.set(group.type, group.totalCount ?? group.results.length);
    });
    return counts;
  }, [responseData]);

  const resetSearch = useCallback(() => {
    setOpen(false);
    setRows([]);
    setResponseData(undefined);
    setSearch("");
  }, []);

  const viewAll = useMemo<ViewAllState>(
    () => ({
      totalCount,
      onViewAll: onClickViewAll
        ? () => {
            onClickViewAll(search);
            resetSearch();
          }
        : undefined,
    }),
    [onClickViewAll, resetSearch, search, totalCount],
  );

  return (
    <ViewAllContext.Provider value={viewAll}>
      <AjrakAutocomplete<Row, false, false, true>
        id="global-search-autocomplete"
        disabled={disabled}
        disablePortal
        clearOnBlur
        fullWidth
        freeSolo
        value={null}
        inputValue={search}
        options={rows}
        getOptionLabel={getOptionLabel}
        groupBy={(option) => option.type ?? ""}
        filterOptions={(options) => options}
        open={open}
        onClose={() => setOpen(false)}
        onInputChange={(_, value, reason) => {
          if (reason === "reset") return;
          setSearch(value);
        }}
        loading={loading}
        loadingText={
          <AjrakCenter sx={{ minHeight: 120 }}>
            <AjrakCircularProgress size={24} />
          </AjrakCenter>
        }
        noOptionsText={
          search ? (
            <AjrakCenter sx={{ minHeight: 96 }}>
              <AjrakText textVariant="bodyMd" color="text.secondary">
                No results
              </AjrakText>
            </AjrakCenter>
          ) : null
        }
        slots={{ paper: PaperSlot, listbox: ListboxSlot }}
        sx={{
          // The paper renders inside the field (disablePortal), so its rows are styled here.
          "& .MuiAutocomplete-option": {
            minHeight: 36,
            px: `${spacing.sm}px`,
            py: "6px",
            borderRadius: radius.md,
          },
          "& .MuiAutocomplete-option.Mui-focused": {
            bgcolor: "var(--mui-palette-action-hover)",
          },
          "& .MuiAutocomplete-loading, & .MuiAutocomplete-noOptions": { p: 0 },
        }}
        renderInput={(params) => (
          <AjrakTextField
            {...params}
            id="global-search-input"
            placeholder={placeholder}
            variant="standard"
            height="36px"
            slotProps={{
              ...params.slotProps,
              input: {
                ...params.slotProps.input,
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                ),
                endAdornment: null,
                disableUnderline: true,
              },
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") resetSearch();
            }}
            onBlur={resetSearch}
            sx={{
              "& .MuiInputBase-root": {
                height: 36,
                px: `${spacing.sm}px`,
                borderRadius: radius.md,
                bgcolor: "var(--mui-palette-background-default)",
                border: "1px solid var(--mui-palette-divider)",
                transition: "border-color 120ms, box-shadow 120ms",
              },
              "& .MuiInputBase-root:hover": { borderColor: "var(--mui-palette-text-disabled)" },
              "& .MuiInputBase-root.Mui-focused": {
                borderColor: "var(--mui-palette-primary-main)",
                boxShadow: "0 0 0 1px var(--mui-palette-primary-main)",
                bgcolor: "var(--mui-palette-background-paper)",
              },
              "& .MuiInputAdornment-root .MuiSvgIcon-root": { fontSize: 20 },
            }}
          />
        )}
        renderGroup={(params: AutocompleteRenderGroupParams) => {
          const entryConfig = config[params.group];
          return (
            <li key={params.key}>
              <AjrakStack sx={{ "& + &": { mt: `${spacing.xs}px` } }}>
                <AjrakFlex
                  justify="space-between"
                  sx={{ px: `${spacing.sm}px`, pt: `${spacing.sm}px`, pb: `${spacing.xs}px` }}
                >
                  <AjrakText textVariant="uiSm" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {entryConfig?.displayLabel ?? params.group}
                  </AjrakText>
                  <AjrakText textVariant="uiSm" color="text.secondary">
                    {countsByType.get(params.group) ?? 0} results
                  </AjrakText>
                </AjrakFlex>
                <AjrakStack component="ul" sx={{ p: 0, m: 0, listStyle: "none" }}>
                  {params.children}
                </AjrakStack>
              </AjrakStack>
            </li>
          );
        }}
        renderOption={(props, option) => {
          const entryConfig = option.type ? config[option.type] : undefined;

          if (!option.name) {
            return (
              <li {...props} key={`${option.type}-empty`}>
                <AjrakCenter sx={{ width: "100%", py: 1 }}>
                  <AjrakText textVariant="uiMd" color="text.secondary">
                    No results
                  </AjrakText>
                </AjrakCenter>
              </li>
            );
          }

          return (
            <li {...props} key={option.id ?? `${option.type}-${option.name}`}>
              <AjrakFlex
                justify="space-between"
                align="center"
                gap="md"
                sx={{ width: "100%", minHeight: 24, cursor: "pointer" }}
                onClick={() => {
                  entryConfig?.onClickResult(option as Row);
                  resetSearch();
                }}
              >
                <AjrakInline align="center" gap="md" sx={{ minWidth: 0 }}>
                  {option.image ? (
                    <AjrakCenter
                      component="span"
                      sx={{ width: 24, height: 24, borderRadius: "50%", overflow: "hidden" }}
                    >
                      <img src={option.image} alt="" width={24} height={24} />
                    </AjrakCenter>
                  ) : (
                    entryConfig?.icon
                  )}
                  <AjrakText textVariant="bodyMd" truncate>
                    {renderHighlightedText(option.name, search)}
                  </AjrakText>
                </AjrakInline>
                <AjrakText
                  textVariant="uiMd"
                  color="text.secondary"
                  truncate
                  sx={{ flexShrink: 1, maxWidth: "45%" }}
                >
                  {renderHighlightedText(option.description, search)}
                </AjrakText>
              </AjrakFlex>
            </li>
          );
        }}
      />
    </ViewAllContext.Provider>
  );
}

GlobalSearchImpl.displayName = "AjrakGlobalSearch";

export const AjrakGlobalSearch = memo(GlobalSearchImpl) as <Row extends AjrakSearchResultRow>(
  props: Readonly<AjrakGlobalSearchProps<Row>>,
) => React.ReactElement | null;
