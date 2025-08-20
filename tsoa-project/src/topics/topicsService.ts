import { TopicRepository } from "./topic.repository";
import {
  CreateTopicDTO,
  Topic,
  UpdateTopicDTO,
} from "./topic.types";
import ExcelJS from "exceljs";

export class TopicsService {
  public getTopics(): Promise<Topic[]> {
    return TopicRepository.getTopics();
  }
  public createTopic(data: CreateTopicDTO): Promise<Topic> {
    return TopicRepository.createTopic(data);
  }
  public updateTopic(
    id: string,
    data: Partial<UpdateTopicDTO>
  ): Promise<Topic> {
    return TopicRepository.updateTopic(id, data);
  }
  public async uploadTopic(file: Express.Multer.File): Promise<Topic[]> {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(file.buffer as unknown as ArrayBuffer);

    const basicInfoSheet = workbook.getWorksheet("Basic Info");
    const frameworkSheet = workbook.getWorksheet("Framework References");
    const subtopicsSheet = workbook.getWorksheet("Subtopics");

    if (!basicInfoSheet || !frameworkSheet || !subtopicsSheet) {
      throw new Error("One or more required sheets are missing");
    }

    const topics: Record<string, CreateTopicDTO> = {};

    basicInfoSheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;

      const topicName = row.getCell(1).text.trim();
      const topicCode = row.getCell(2).text.trim();
      const pillar = row.getCell(3).text.trim();
      const desc = row.getCell(4).text.trim();

      topics[topicCode] = {
        name: topicName,
        code: topicCode,
        desc,
        type: pillar,
        frameworkReferences: [],
        subtopics: [],
      };
    });
    frameworkSheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return; // skip header

      const topicCode = row.getCell(1).text.trim();
      const framework = row.getCell(2).text.trim();
      const reference = row.getCell(3).text.trim();

      if (topics[topicCode]) {
        topics[topicCode].frameworkReferences?.push({
          type: framework,
          code: reference,
          desc: "", 
        });
      }
    });
    subtopicsSheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return; 

      const topicCode = row.getCell(1).text.trim();
      const subName = row.getCell(2).text.trim();
      const subCode = row.getCell(3).text.trim();
      const subDesc = row.getCell(4).text.trim();

      if (topics[topicCode]) {
        topics[topicCode].subtopics?.push({
          name: subName,
          code: subCode,
          desc: subDesc,
        });
      }
    });
    return TopicRepository.createManyTopic(Object.values(topics));
  }
}
