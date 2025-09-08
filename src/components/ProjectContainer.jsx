import React from 'react'
import projects from '../assets/projects'

function ProjectContainer() {
  return (
    <div className='container-fluid bg-secondary-subtle'>
        <h1 className='text-center'>Projects</h1>

        <div className="project-container d-flex flex-wrap justify-content-center justify-items-center m-0 p-0">
            {
               projects.map((project, index) => {
                    return (
                        <div
                        className="project-card border border-black m-2 bg-light"
                        style={{ width: '18rem', height: '18rem' }}
                        key={index}
                        >
                            <h3 className="text-center bg-secondary p-3 text-white">
                                {project.title}
                            </h3>
                            <p className="text-center p-2">
                                {project.description}
                            </p>
                        </div>
                    );
                })            
            }
        </div>
    </div>
  )
}

export default ProjectContainer