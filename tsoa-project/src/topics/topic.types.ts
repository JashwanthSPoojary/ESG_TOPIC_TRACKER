export interface Topic {
  id?: string;
  name: string;
  code: string;
  desc: string;
  type: string;

  frameworkReferences?: {
    id?: string;
    type: string;
    code: string;
    desc: string;
  }[];

  subtopics?: {
    id?: string;
    name: string;
    code: string;
    desc: string;
  }[];
}
export interface CreateTopicDTO {
  name: string;
  code: string;
  desc: string;
  type: string;
  frameworkReferences?: {
    type: string;
    code: string;
    desc: string;
  }[];

  subtopics?: {
    name: string;
    code: string;
    desc: string;
  }[];
}
export interface UpdateTopicDTO {
  id: string;
  name: string;
  code: string;
  desc: string;
  type: string;
  frameworkReferences?: {
    id: string;
    type: string;
    code: string;
    desc: string;
  }[];
  subtopics?: {
    id: string;
    name: string;
    code: string;
    desc: string;
  }[];
}

export type BasicInfoRow = {
  name: string;
  code: string;
  desc: string;
  type: string;
};

export type FrameworkRow = {
  type: string;
  code: string;
  desc: string;
};

export type SubtopicRow = {
  name: string;
  code: string;
  desc: string;
};
