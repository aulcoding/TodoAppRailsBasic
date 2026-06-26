import React from "react";

/**
 * @typedef {Object} SegmentedControlProps
 * @property {number} selectedSegmentIndex
 * @property {string[]} segments
 * @property {(index: number) => void} onSelectSegment
 */

export class SegmentedControl extends React.Component {
  constructor(props) {
    super(props);
    this.handleSelectSegment = this.handleSelectSegment.bind(this);
  }

  /**
   * @param {React.MouseEvent} event
   * */
  handleSelectSegment(event) {
    const index = Number(event.currentTarget.dataset.index);
    if (index !== this.props.selectedSegmentIndex) {
      this.props.onSelectSegment(index);
    }
  }

  render() {
    const { segments, selectedSegmentIndex } = this.props;

    return (
      <div className="inline-flex p-0.5 rounded-md bg-neutral-50">
        {segments.map((segment, index) => {
          const isSelected = index === selectedSegmentIndex;
          return (
            <button
              key={segment}
              type="button"
              data-index={index}
              className={`
                px-3.5 py-1.25 rounded-sm font-medium 
                ${isSelected ? "bg-white text-neutral-900" : "bg-transparent text-neutral-400"}
              `}
              onClick={this.handleSelectSegment}
            >
              {segment}
            </button>
          );
        })}
      </div>
    );
  }
}
