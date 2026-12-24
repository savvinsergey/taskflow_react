export interface ProjectsRemoteProps {
  config: {
    apiUrl: string;
  };
  events?: ProjectsEvents;
}

export interface ProjectsEvents {
  subscribe(listener: () => void): () => void;
}
