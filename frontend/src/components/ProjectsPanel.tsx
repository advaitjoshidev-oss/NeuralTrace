
import { useEffect, useState, type FormEvent } from 'react';

import {
  createProject,
  createService,
  getProjects,
  getServices,
  type Project,
  type Service,
} from '../services/api';

export default function ProjectsPanel() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  const [selectedProjectId, setSelectedProjectId] =
    useState<number | null>(null);

  const [projectName, setProjectName] = useState('');
  const [description, setDescription] = useState('');
  const [environment, setEnvironment] = useState('development');

  const [serviceName, setServiceName] = useState('');
  const [serviceType, setServiceType] = useState('backend');

  const [loading, setLoading] = useState(true);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [savingProject, setSavingProject] = useState(false);
  const [savingService, setSavingService] = useState(false);
  const [error, setError] = useState('');

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );

  // Load projects from FastAPI
  useEffect(() => {
    let active = true;

    async function loadProjects() {
      try {
        const data = await getProjects();

        if (!active) return;

        setProjects(data);

        if (data.length > 0) {
          setSelectedProjectId(data[0].id);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load projects'
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProjects();

    return () => {
      active = false;
    };
  }, []);

  // Load services whenever selected project changes
  useEffect(() => {
    if (selectedProjectId === null) {
      setServices([]);
      setServicesLoading(false);
      return;
    }

    // Capture a validated number for the async function
    const projectId = selectedProjectId;

    let active = true;

    async function loadServices() {
      setServicesLoading(true);
      setError('');

      try {
        const data = await getServices(projectId);

        if (active) {
          setServices(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load services'
          );
        }
      } finally {
        if (active) {
          setServicesLoading(false);
        }
      }
    }

    loadServices();

    return () => {
      active = false;
    };
  }, [selectedProjectId]);

  // Create a project in MySQL through FastAPI
  async function handleCreateProject(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError('');
    setSavingProject(true);

    try {
      const created = await createProject({
        name: projectName.trim(),
        description: description.trim() || null,
        environment,
      });

      setProjects((current) => [created, ...current]);
      setSelectedProjectId(created.id);

      setProjectName('');
      setDescription('');
      setEnvironment('development');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to create project'
      );
    } finally {
      setSavingProject(false);
    }
  }

  // Create a service for selected project
  async function handleCreateService(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (selectedProjectId === null) {
      return;
    }

    // Capture the validated project ID
    const projectId = selectedProjectId;

    setError('');
    setSavingService(true);

    try {
      const created = await createService(projectId, {
        name: serviceName.trim(),
        service_type: serviceType,
      });

      setServices((current) => [created, ...current]);

      setServiceName('');
      setServiceType('backend');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to create service'
      );
    } finally {
      setSavingService(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#111a2d] p-8 text-slate-300">
        Loading projects from NeuralTrace API...
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Projects
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Manage your projects and monitored services.
          Data is loaded from your MySQL database.
        </p>
      </div>

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300"
        >
          {error}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-2">

        {/* Create Project */}
        <section className="rounded-xl border border-white/10 bg-[#111a2d] p-5">
          <h2 className="font-semibold text-white">
            Create New Project
          </h2>

          <form
            onSubmit={handleCreateProject}
            className="mt-5 space-y-4"
          >
            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Project Name
              </label>

              <input
                required
                minLength={2}
                maxLength={120}
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Example: Payment Monitoring"
                className="w-full rounded-lg border border-white/10 bg-[#0b1020] px-3 py-3 text-sm text-white outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Description
              </label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your application"
                rows={3}
                className="w-full rounded-lg border border-white/10 bg-[#0b1020] px-3 py-3 text-sm text-white outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Environment
              </label>

              <select
                value={environment}
                onChange={(e) => setEnvironment(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#0b1020] px-3 py-3 text-sm text-white"
              >
                <option value="development">Development</option>
                <option value="staging">Staging</option>
                <option value="production">Production</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={savingProject}
              className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
            >
              {savingProject ? 'Creating...' : '+ Create Project'}
            </button>
          </form>
        </section>

        {/* Saved Projects */}
        <section className="rounded-xl border border-white/10 bg-[#111a2d] p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white">
              Saved Projects
            </h2>

            <span className="rounded-full bg-indigo-500/15 px-3 py-1 text-xs text-indigo-300">
              {projects.length} Projects
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {projects.length === 0 ? (
              <p className="text-sm text-slate-400">
                No projects found. Create your first project.
              </p>
            ) : (
              projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`w-full rounded-lg border p-4 text-left transition ${
                    selectedProjectId === project.id
                      ? 'border-indigo-500 bg-indigo-500/10'
                      : 'border-white/10 bg-[#0b1020] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-white">
                      {project.name}
                    </span>

                    <span className="text-xs text-indigo-300">
                      #{project.id}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    {project.description || 'No description'}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Environment: {project.environment}
                  </p>
                </button>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Selected Project Services */}
      <section className="rounded-xl border border-white/10 bg-[#111a2d] p-5">
        <h2 className="font-semibold text-white">
          Services
          {selectedProject ? ` – ${selectedProject.name}` : ''}
        </h2>

        {!selectedProject ? (
          <p className="mt-4 text-sm text-slate-400">
            Create or select a project to manage services.
          </p>
        ) : (
          <>
            <form
              onSubmit={handleCreateService}
              className="mt-5 grid gap-3 md:grid-cols-3"
            >
              <input
                required
                minLength={2}
                maxLength={120}
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                placeholder="Service name"
                className="rounded-lg border border-white/10 bg-[#0b1020] px-3 py-3 text-sm text-white outline-none focus:border-indigo-500"
              />

              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="rounded-lg border border-white/10 bg-[#0b1020] px-3 py-3 text-sm text-white"
              >
                <option value="backend">Backend</option>
                <option value="frontend">Frontend</option>
                <option value="database">Database</option>
                <option value="microservice">Microservice</option>
              </select>

              <button
                type="submit"
                disabled={savingService}
                className="rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                {savingService ? 'Adding...' : '+ Add Service'}
              </button>
            </form>

            <div className="mt-6 space-y-3">
              {servicesLoading ? (
                <p className="text-sm text-slate-400">
                  Loading services...
                </p>
              ) : services.length === 0 ? (
                <p className="text-sm text-slate-400">
                  No services registered for this project.
                </p>
              ) : (
                services.map((service) => (
                  <div
                    key={service.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0b1020] p-4"
                  >
                    <div>
                      <p className="font-medium text-white">
                        {service.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Service ID: {service.id} · Project ID: {service.project_id}
                      </p>
                    </div>

                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                      {service.service_type}
                    </span>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
