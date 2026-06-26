import React from "react";
import IconListClipboard from "@Icons/icon-list-clipboard.svg";
import IconlistLayout from "@Icons/icon-list-layout.svg";
import IconSquareCheck from "@Icons/icon-square-check.svg";

const WIDGET_VARIANTS = Object.freeze({
  lead: {
    iconUrl: IconListClipboard,
    label: "Task",
    gradient: "bg-linear-to-b from-[#cf8bf9] to-[#b264fd]",
    textColor: "text-[#f2c7ff]",
  },
  info: {
    iconUrl: IconlistLayout,
    label: "Active",
    gradient: "bg-linear-to-b from-[#5f98ff] to-[#1865d5]",
    textColor: "text-[#82d0ff]",
  },
  success: {
    iconUrl: IconSquareCheck,
    label: "Done",
    gradient: "bg-linear-to-b from-[#85e980] to-[#4d9a44]",
    textColor: "text-[#d4f5d0]",
  },
});

/**
 * @typedef {Object} StatWidgetProps
 * @property {'lead' | 'info' | 'succsess'} color
 * @property {number} value
 */

/**
 * @extends {React.Component<StatWidgetProps>}
 */

export class StatWidget extends React.Component {
  render() {
    const { color, value } = this.props;
    const variant = WIDGET_VARIANTS[color];

    return (
      <div
        className={`flex-1 p-3 rounded-xl ${variant.gradient} ${variant.textColor}`}
      >
        <div className="block mb-2">
          <img src={variant.iconUrl} alt={variant.label} />
        </div>
        <div className="flex justify-between items-end">
          <span className="text-sm font-semibold">{variant.label}</span>
          <span className="text-[40px] font-semibold leading-10">{value}</span>
        </div>
      </div>
    );
  }
}
