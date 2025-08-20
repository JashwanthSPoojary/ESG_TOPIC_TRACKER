import {  CreateTopicDTO, Topic } from "src/topics/topic.types";

export function mapToTopic(doc: any): Topic {
  return {
    id: doc._id?.toString(),
    name: doc.name,
    code: doc.code,
    desc: doc.desc,
    type: doc.type,

    frameworkReferences:
      doc.frameworkReferences?.map((f: any) => ({
        id: f._id?.toString(),
        type: f.type,
        code: f.code,
        desc: f.desc,
      })) ?? [],

    subtopics:
      doc.subtopics?.map((s: any) => ({
        id: s._id?.toString(),
        name: s.name,
        code: s.code,
        desc: s.desc,
      })) ?? [],
  };
}


type SheetRow = Record<string, any>;

export function mapToCreateTopicDTO(
  basicInfo: SheetRow[],
  frameworkReferences: SheetRow[],
  subtopics: SheetRow[]
): CreateTopicDTO[] {
  return basicInfo.map((topic) => {
    const topicCode = topic["Topic Code"];

    const frameworks = frameworkReferences
      .filter((f) => f["Topic Code"] === topicCode)
      .map((f) => ({
        type: f["Framework"],
        code: f["Framework Reference"], 
        desc: f["Description"] || "", 
      }));

    const subs = subtopics
      .filter((s) => s["Topic Code"] === topicCode)
      .map((s) => ({
        name: s["Subtopic Name"],
        code: s["Subtopic Code"],
        desc: s["Subtopic Description"],
      }));

    const dto: CreateTopicDTO = {
      name: topic["Topic Name"],
      code: topicCode,
      desc: topic["Description"],
      type: topic["ESG Pillar"],
      frameworkReferences: frameworks.length ? frameworks : undefined,
      subtopics: subs.length ? subs : undefined,
    };

    return dto;
  });
}


