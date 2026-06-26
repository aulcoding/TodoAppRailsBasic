import React from "react";
import IconPenLine from "@Icons/icon-pen-line.svg";
import IconPlusEnable from "@Icons/icon-plus.svg";
import IconPlusDisable from "@Icons/icon-plus-disabled.svg";

export class InputControl extends React.Component {
  constructor(props) {
    super(props);

    this.handleChangeInputValue = this.handleChangeInputValue.bind(this);
    this.handleEnterKeyDown = this.handleEnterKeyDown.bind(this);
  }

  handleChangeInputValue(event) {
    this.props.onChangeInputValue(event.currentTarget.value);
  }

  handleEnterKeyDown(e) {
    if (e.key === "Enter") {
      this.props.onAddTask();
    }
  }

  render() {
    const isButtonDisabled = this.props.value.trim().length === 0;
    const { value, onAddTask } = this.props;

    return (
      <div className="py-2 px-4.5 mb-2.5">
        <div className="flex items-center gap-3">
          <span>
            <img src={IconPenLine} />
          </span>
          <input
            autoFocus
            type="text"
            value={value}
            className="flex-1 border-none bg-transparent outline-none font-medium"
            placeholder="Add a new task..."
            onChange={this.handleChangeInputValue}
            onKeyDown={this.handleEnterKeyDown}
          />
          <button
            disabled={isButtonDisabled}
            className="inline-flex items-center 
              gap-2 py-1.5 px-2.5 border-none rounded-md
              bg-neutral-900 text-white font-medium transition-colors duration-300
              disabled:bg-bg-disable disabled:text-disable"
            onClick={onAddTask}
          >
            <img
              src={isButtonDisabled ? IconPlusDisable : IconPlusEnable}
              alt=""
            />
            Add
          </button>
        </div>
      </div>
    );
  }
}
