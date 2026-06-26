import React from "react";
import { Header } from "@components/Header";
import { SegmentedControl } from "@components/SegmentedControl";
import { TaskList } from "@HomeComponents/TaskList";
import { StatWidget } from "@HomeComponents/StatWidget";
import { InputControl } from "@HomeComponents/InputControl";
import { EmptyArea } from "@HomeComponents/EmptyArea";

// ---------------------------------------------------------------------------
// Types / Constants
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} Task
 * @property {string}  id          - Unique identifier (UUID v4).
 * @property {string}  label       - Display text of the task.
 * @property {boolean} isCompleted - Whether the task has been completed.
 */

/** @enum {string} */
const Status = Object.freeze({
  ALL: "All",
  ACTIVE: "Active",
  COMPLETED: "Completed",
});

const STATUSES = Object.values(Status);

const FilterIndex = Object.freeze({
  ALL: 0,
  ACTIVE: 1,
  COMPLETED: 2,
});

// ---------------------------------------------------------------------------
// Pure helpers  (no side-effects, fully unit-testable)
// ---------------------------------------------------------------------------

/**
 * Creates a new Task object.
 *
 * @param {string}  label
 * @param {boolean} [isCompleted=false]
 * @returns {Task}
 */
function createTask(label, isCompleted = false) {
  return Object.freeze({
    id: crypto.randomUUID(),
    label,
    isCompleted,
  });
}

/**
 * Strips leading whitespace from a string.
 *
 * @param {string} value
 * @returns {string}
 */
function sanitizeInput(value) {
  return value.replace(/^\s+/, "");
}

/**
 * Returns tasks filtered by the given segment index.
 *
 * @param {Task[]} tasks
 * @param {number} filterIndex
 * @returns {Task[]}
 */
function filterTasks(tasks, filterIndex) {
  switch (filterIndex) {
    case FilterIndex.ACTIVE:
      return tasks.filter((task) => !task.isCompleted);
    case FilterIndex.COMPLETED:
      return tasks.filter((task) => task.isCompleted);
    default:
      return tasks;
  }
}

/**
 * Derives aggregated counts from a task list.
 *
 * @param {Task[]} tasks
 * @returns {{ total: number, active: number, completed: number }}
 */
function deriveStats(tasks) {
  const completed = tasks.filter((task) => task.isCompleted).length;
  return {
    total: tasks.length,
    active: tasks.length - completed,
    completed,
  };
}

/**
 * Toggles the `isCompleted` flag of a task by id.
 *
 * @param {Task[]} tasks
 * @param {string} id
 * @returns {Task[]}
 */
function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, isCompleted: !task.isCompleted } : task,
  );
}

/**
 * Replaces the label of a task by id.
 *
 * @param {Task[]} tasks
 * @param {string} id
 * @param {string} label
 * @returns {Task[]}
 */
function editTask(tasks, id, label) {
  return tasks.map((task) => (task.id === id ? { ...task, label } : task));
}

/**
 * Removes a task by id.
 *
 * @param {Task[]} tasks
 * @param {string} id
 * @returns {Task[]}
 */
function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

// ---------------------------------------------------------------------------
// Component state shape
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} HomeState
 * @property {string}  inputValue            - Current text in the add-task input.
 * @property {number}  selectedSegmentIndex  - Active filter tab index.
 * @property {Task[]}  tasks                 - Master task list.
 */

/** @returns {HomeState} */
function initialState() {
  return {
    inputValue: "",
    selectedSegmentIndex: FilterIndex.ALL,
    tasks: [],
  };
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export class Home extends React.Component {
  /** @param {object} props */
  constructor(props) {
    super(props);

    /** @type {HomeState} */
    this.state = initialState();

    this.handleChangeInputValue = this.handleChangeInputValue.bind(this);
    this.handleAddTask = this.handleAddTask.bind(this);
    this.handleRemoveTask = this.handleRemoveTask.bind(this);
    this.handleToggleTask = this.handleToggleTask.bind(this);
    this.handleEditTask = this.handleEditTask.bind(this);
    this.handleSelectSegment = this.handleSelectSegment.bind(this);
  }

  // -------------------------------------------------------------------------
  // Event handlers
  // -------------------------------------------------------------------------

  /**
   * Sanitizes and stores the raw input value.
   *
   * @param {string} value
   */
  handleChangeInputValue(value) {
    this.setState({ inputValue: sanitizeInput(value) });
  }

  /** Appends a new task when the input is non-blank. */
  handleAddTask() {
    const { inputValue, tasks } = this.state;

    if (!inputValue.trim()) return;

    this.setState({
      tasks: [...tasks, createTask(inputValue)],
      inputValue: "",
    });
  }

  /**
   * Removes the task with the given id.
   *
   * @param {string} id
   */
  handleRemoveTask(id) {
    this.setState(({ tasks }) => ({ tasks: removeTask(tasks, id) }));
  }

  /**
   * Flips the completion state of the task with the given id.
   *
   * @param {string} id
   */
  handleToggleTask(id) {
    this.setState(({ tasks }) => ({ tasks: toggleTask(tasks, id) }));
  }

  /**
   * Replaces the label of the task with the given id.
   *
   * @param {string} id
   * @param {string} label
   */
  handleEditTask(id, label) {
    this.setState(({ tasks }) => ({ tasks: editTask(tasks, id, label) }));
  }

  /**
   * Changes the active filter tab.
   *
   * @param {number} index
   */
  handleSelectSegment(index) {
    this.setState({ selectedSegmentIndex: index });
  }

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  render() {
    const { inputValue, selectedSegmentIndex, tasks } = this.state;
    const stats = deriveStats(tasks);
    const visibleTasks = filterTasks(tasks, selectedSegmentIndex);
    const isEmpty = tasks.length === 0;

    return (
      <main className="mt-[10vh] w-150 mx-auto bg-[#f9f9f9] rounded-3xl">
        <Header title="Todolist" />

        <div className="flex gap-1.5 px-4.5 mb-2.5">
          <StatWidget color="lead" value={stats.total} />
          <StatWidget color="info" value={stats.active} />
          <StatWidget color="success" value={stats.completed} />
        </div>

        <InputControl
          value={inputValue}
          onChangeInputValue={this.handleChangeInputValue}
          onAddTask={this.handleAddTask}
        />

        <div className="px-2 pb-2">
          <section className="rounded-xl bg-white border border-neutral-100">
            <div className="p-3.5 border-b border-neutral-100">
              <nav className="inline-flex p-0.5 rounded-md bg-neutral-50">
                <SegmentedControl
                  segments={STATUSES}
                  selectedSegmentIndex={selectedSegmentIndex}
                  onSelectSegment={this.handleSelectSegment}
                />
              </nav>
            </div>

            <div className="p-3.5 h-89.75 overflow-x-hidden overflow-y-scroll">
              {isEmpty ? (
                <EmptyArea />
              ) : (
                <TaskList
                  tasks={visibleTasks}
                  onRemoveTaskItem={this.handleRemoveTask}
                  onHandleChangeInput={this.handleEditTask}
                  onToggleCompletedTaskItem={this.handleToggleTask}
                />
              )}
            </div>
          </section>
        </div>
      </main>
    );
  }
}
