import React from "react";

/**
 * @typedef {Object} HeaderProps
 * @property {string} title
 */

/**
 * @extends {React.Component<HeaderProps>}
 */

export class Header extends React.Component {
  render() {
    const { title } = this.props;
    return <h1 className="block p-4.5 text-2xl font-semibold">{title}</h1>;
  }
}
