import React from "react";

export class TaskItem extends React.Component {
  constructor(props) {
    super(props);

    this.handleRemoveTaskItem = this.handleRemoveTaskItem.bind(this);
    this.handleToggleCompletedTaskItem =
      this.handleToggleCompletedTaskItem.bind(this);
    this.handleEditLabelTaskItem = this.handleEditLabelTaskItem.bind(this);
    this.handleChangeInput = this.handleChangeInput.bind(this);
  }

  handleToggleCompletedTaskItem() {
    this.props.onToggleCompletedTaskItem(this.props.task.id);
  }

  handleRemoveTaskItem() {
    this.props.onRemoveTaskItem(this.props.task.id);
  }

  handleEditLabelTaskItem(e) {
    const taskItem = e.target.closest("li");
    const inputElement = taskItem.querySelector("input");

    if (inputElement) {
      inputElement.focus();
    }
  }

  handleChangeInput(e) {
    this.props.onHandleChangeInput(this.props.task.id, e.target.value);
  }

  render() {
    const { task } = this.props;

    return (
      <li
        className={`group flex items-center gap-3 h-14 px-4.5 rounded-md border border-border transition-colors ${task.isCompleted ? "line-through bg-[#f9f9f9]" : ""}`}
      >
        <span
          onClick={this.handleToggleCompletedTaskItem}
          className={`inline-block w-5 h-5 rounded-md border border-neutral-200 cursor-pointer ${task.isCompleted ? "bg-[url(icons/icon-check.svg)] bg-no-repeat bg-center" : ""}`}
        ></span>

        <input
          type="text"
          value={task.label}
          onChange={this.handleChangeInput}
          className="flex-1 font-medium leading-[1.1875] cursor-pointer bg-transparent outline-none"
        />
        <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            className="w-4 h-4 bg-[url(icons/icon-pen-square.svg)] border-none cursor-pointer"
            onClick={this.handleEditLabelTaskItem}
          />
          <button
            className="w-4 h-4 bg-[url(icons/icon-trash.svg)] border-none cursor-pointer"
            onClick={this.handleRemoveTaskItem}
          />
        </div>
      </li>
    );
  }
}
