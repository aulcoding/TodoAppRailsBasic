import React from "react";
import { TaskItem } from "../TaskItem";

export class TaskList extends React.Component {
  render() {
    return (
      <ul className="flex flex-col gap-2.5">
        {this.props.tasks.map((task) => (
          <TaskItem
            task={task}
            key={task.id}
            onRemoveTaskItem={this.props.onRemoveTaskItem}
            onToggleCompletedTaskItem={this.props.onToggleCompletedTaskItem}
            onHandleChangeInput={this.props.onHandleChangeInput}
          />
        ))}
      </ul>
    );
  }
}
