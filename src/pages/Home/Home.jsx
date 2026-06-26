import React from "react";
import { Header } from "@components/Header";
import { SegmentedControl } from "@components/SegmentedControl";
import { TaskList } from "@HomeComponents/TaskList";
import { StatWidget } from "@HomeComponents/StatWidget";
import { InputControl } from "@HomeComponents/InputControl";
import { EmptyArea } from "@HomeComponents/EmptyArea";

export class Task {
  constructor(label, isCompleted) {
    this.id = crypto.randomUUID();
    this.label = label;
    this.isCompleted = isCompleted ?? false;
  }
}

const Status = Object.freeze({
  ALL: "All",
  ACTIVE: "Active",
  COMPLETED: "Completed",
});

const statuses = Object.values(Status);

export class Home extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      inputValue: "",
      selectedSegmentIndex: 0,
      tasks: [],
    };

    this.handleSelectSegment = this.handleSelectSegment.bind(this);
    this.getFilteredTasks = this.getFilteredTasks.bind(this);
    this.handleAddTask = this.handleAddTask.bind(this);
    this.handleChangeInputValue = this.handleChangeInputValue.bind(this);

    this.handleRemoveTaskItem = this.handleRemoveTaskItem.bind(this);

    this.handleToggleCompletedTaskItem =
      this.handleToggleCompletedTaskItem.bind(this);

    this.handleEditTaskItem = this.handleEditTaskItem.bind(this);
  }

  /**
   *
   * @param {string} value
   */

  handleChangeInputValue(value) {
    const result = value.replace(/^\s+/, "");
    this.setState({ inputValue: result });
  }

  handleAddTask() {
    const value = this.state.inputValue;
    if (value.trim().length !== 0) {
      this.setState({
        tasks: [...this.state.tasks, new Task(value)],
        inputValue: "",
      });
    }
  }

  getFilteredTasks() {
    const index = this.state.selectedSegmentIndex;
    if (index === 1) {
      return this.state.tasks.filter((task) => !task.isCompleted);
    } else if (index === 2) {
      return this.state.tasks.filter((task) => task.isCompleted);
    }
    return this.state.tasks;
  }

  /**
   *
   * @param {number} id
   */

  handleRemoveTaskItem(id) {
    this.setState({
      tasks: this.state.tasks.filter((task) => task.id !== id),
    });
  }

  /**
   *
   * @param {number} id
   */

  handleToggleCompletedTaskItem(id) {
    this.setState({
      tasks: this.state.tasks.map((task) => {
        if (task.id === id) {
          return { ...task, isCompleted: !task.isCompleted };
        }
        return task;
      }),
    });
  }

  /**
   *
   * @param {number} id
   * @param {string} value
   */

  handleEditTaskItem(id, value) {
    this.setState({
      tasks: this.state.tasks.map((task) => {
        if (task.id === id) {
          return { ...task, label: value };
        }
        return task;
      }),
    });
  }

  /**
   *
   * @param {number} index
   */

  handleSelectSegment(index) {
    this.setState({ selectedSegmentIndex: index });
  }

  render() {
    const totalTask = this.state.tasks.length;
    const activeTask = this.state.tasks.filter(
      (task) => !task.isCompleted,
    ).length;
    const completedTask = this.state.tasks.filter(
      (task) => task.isCompleted,
    ).length;
    return (
      <main className="mt-[10vh] w-150 mx-auto bg-[#f9f9f9] rounded-3xl">
        <Header title={"Todolist"} />
        <div className="flex gap-1.5 px-4.5 mb-2.5">
          <StatWidget color="lead" value={totalTask} />
          <StatWidget color="info" value={activeTask} />
          <StatWidget color="success" value={completedTask} />
        </div>
        <InputControl
          value={this.state.inputValue}
          onChangeInputValue={this.handleChangeInputValue}
          onAddTask={this.handleAddTask}
        />
        <div className="px-2 pb-2">
          <section className="rounded-xl bg-white border border-neutral-100 ">
            <div className="p-3.5 border-b border-neutral-100">
              <nav className="inline-flex p-0.5 rounded-md bg-neutral-50">
                <SegmentedControl
                  segments={statuses}
                  selectedSegmentIndex={this.state.selectedSegmentIndex}
                  onSelectSegment={this.handleSelectSegment}
                />
              </nav>
            </div>
            <div className="p-3.5 h-89.75 overflow-x-hidden overflow-y-scroll">
              {this.state.tasks.length === 0 ? (
                <EmptyArea />
              ) : (
                <TaskList
                  tasks={this.getFilteredTasks()}
                  onRemoveTaskItem={this.handleRemoveTaskItem}
                  onHandleChangeInput={this.handleEditTaskItem}
                  onToggleCompletedTaskItem={this.handleToggleCompletedTaskItem}
                />
              )}
            </div>
          </section>
        </div>
      </main>
    );
  }
}
