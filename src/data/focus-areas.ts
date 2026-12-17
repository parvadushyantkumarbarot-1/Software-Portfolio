export interface FocusArea {
  title: string;
  description: string;
  icon: "server" | "network" | "cloud" | "workflow" | "layers" | "brain";
}

export const focusAreas: FocusArea[] = [
  {
    title: "Backend Systems",
    description:
      "Python/FastAPI and Java/Spring Boot services for document search, metadata, submissions, and workflow status.",
    icon: "server",
  },
  {
    title: "Distributed Architecture",
    description:
      "Event-driven services and durable workflows, with retries and idempotency for transient failures and duplicate delivery.",
    icon: "network",
  },
  {
    title: "Cloud-Native Infrastructure",
    description:
      "Docker and Amazon EKS deployments with Helm, automated testing, and staged rollouts.",
    icon: "cloud",
  },
  {
    title: "Event-Driven Processing",
    description:
      "Asynchronous processing for ingestion, document jobs, and stage notifications, supporting 1M+ daily events in production.",
    icon: "workflow",
  },
  {
    title: "Platform Engineering",
    description:
      "Service monitoring and incident investigation using OpenTelemetry traces, CloudWatch logs, and Prometheus/Grafana metrics.",
    icon: "layers",
  },
  {
    title: "Production AI Infrastructure",
    description:
      "LLM integration, retrieval-augmented generation, and vector search for enterprise document workflows, plus tool calling for incident investigation.",
    icon: "brain",
  },
];
