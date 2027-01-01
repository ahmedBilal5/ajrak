import { useMemo, useState } from "react";

import type { AjrakCanvasValidationWidgetProps } from "../types";
import { AjrakCanvasValidationPopover } from "./AjrakCanvasValidationPopover";
import { AjrakCanvasValidationTrigger } from "./AjrakCanvasValidationTrigger";
import { getValidationSummary } from "./validationUtils";

export const AjrakCanvasValidationWidget = ({
  popoverId,
  activePopoverId,
  onActivePopoverChange,
  groups,
  validationStatus,
  nodeIdScope,
  iconSize,
  disableAccordion,
  readOnly,
  renderNodeIcon,
  renderValidationItem,
}: AjrakCanvasValidationWidgetProps) => {
  const [anchorElement, setAnchorElement] = useState<Element | null>(null);

  const scopedGroups = useMemo(
    () => (nodeIdScope ? groups.filter((group) => group.nodeId === nodeIdScope) : groups),
    [groups, nodeIdScope],
  );

  const summary = useMemo(() => getValidationSummary(scopedGroups), [scopedGroups]);

  return (
    <>
      <AjrakCanvasValidationTrigger
        summary={summary}
        validationStatus={validationStatus}
        nodeScoped={Boolean(nodeIdScope)}
        popoverId={popoverId}
        activePopoverId={activePopoverId}
        onActivePopoverChange={onActivePopoverChange}
        iconSize={iconSize}
        onAnchorElementChange={setAnchorElement}
      />
      <AjrakCanvasValidationPopover
        open={activePopoverId === popoverId}
        onClose={() => onActivePopoverChange(null)}
        anchorElement={anchorElement}
        groups={scopedGroups}
        validationStatus={validationStatus}
        disableAccordion={disableAccordion}
        readOnly={readOnly}
        renderNodeIcon={renderNodeIcon}
        renderValidationItem={renderValidationItem}
      />
    </>
  );
};
