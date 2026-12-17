import { createFileRoute } from '@tanstack/react-router'
import Project from '../components/routes/projects/project'

function ProjectRouteComponent() {
  const { project } = Route.useParams()
  return <Project id={project} />
}

export const Route = createFileRoute('/projects_/$project')({
  component: ProjectRouteComponent,
})
