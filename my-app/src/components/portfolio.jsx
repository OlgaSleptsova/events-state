


import React, { Component } from 'react'
import ProjectList from './projectList';
import Toolbar from './toolBar';

export class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.filters = ['All', 'Websites', 'Flayers', 'Business Cards'];
    this.state = { selected: 'All' }
  }

 

  clickHandler(filter) {
    this.setState({ selected: filter });
  }

  listHandler() {
    return this.state.selected === 'All'
      ? this.props.list
      : this.props.list.filter((item) => item.category === this.state.selected)
  }

  render() {
    return (
      <div className='container'>
        <Toolbar
          filters={this.filters}
          selected={this.state.selected}
          onSelectfilter={(filter) => this.clickHandler(filter)}
        />
        <ProjectList projects={this.listHandler()} />
      </div>
    )
  }
}

export default Portfolio