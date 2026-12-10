
const API_BASE_URL = '/api/v1';

export interface Project {
  id: number;
  name: string;
  description: string | null;
  environment: string;
  created_at: string;
}

export interface Service {
  id: number;
  project_id: number;
  name: string;
  service_type: string;
  created_at: string;
}

export interface ProjectInput {
  name: string;
  description: string | null;
  environment: string;
}

export interface ServiceInput {
  name: string;
  service_type: string;
}

// Common API request handler
async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(
    `${API_BASE_URL}${path}`,
    { ...options, headers }
  );

  if (!response.ok) {
    let message = `Request failed: ${response.status}`;

    try {
      const errorData = await response.json();
      message =
        typeof errorData.detail === 'string'
          ? errorData.detail
          : JSON.stringify(errorData.detail ?? errorData);
    } catch {
      // Keep the default error message.
    }

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

// Get all projects
export function getProjects() {
  return request<Project[]>('/projects');
}

// Create a project
export function createProject(data: ProjectInput) {
  return request<Project>('/projects', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Get services for a project
export function getServices(projectId: number) {
  return request<Service[]>(`/projects/${projectId}/services`);
}

// Create a service
export function createService(
  projectId: number,
  data: ServiceInput
) {
  return request<Service>(
    `/projects/${projectId}/services`,
    {
      method: 'POST',
      body: JSON.stringify(data),
    }
  );
}
