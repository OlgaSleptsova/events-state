import React from 'react'


function ProjectList(props) {
  const { projects } = props;

  return (
    <ul className='projectlist'>
      {projects.map((project, index) => {
        return <li className='projectlist__item' key={index}>
          <img src={project.img} alt={project.category} />
        </li>
      })}
    </ul>
  )
}



export default ProjectList