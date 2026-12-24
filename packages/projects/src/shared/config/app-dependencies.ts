import type {ProjectsEvents} from "contracts";

export interface AppDependencies {
  apiUrl: string;
  events?: ProjectsEvents;
}
