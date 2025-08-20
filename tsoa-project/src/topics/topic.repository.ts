import { mapToTopic } from "./topic.mapper";
import { mongooseModal } from "./topic.modal";
import { CreateTopicDTO, Topic, UpdateTopicDTO } from "./topic.types";

export const TopicRepository = {
  getTopics: async (): Promise<Topic[]> => {
    const rawMongooseData = await mongooseModal.find().lean();
    return rawMongooseData.map((doc) => mapToTopic(doc));
  },
  createTopic : async (data:Topic) : Promise<Topic> => {
    const rawMongooseData = await mongooseModal.create(data);
    return mapToTopic(rawMongooseData.toObject());
  },
  createManyTopic: async (data: CreateTopicDTO[]):Promise<Topic[]>=>{
    const rawMongooseData = await mongooseModal.insertMany(data, { ordered: false });
    return rawMongooseData.map((doc) => mapToTopic(doc));
  },
  updateTopic : async (id:string,data:Partial<UpdateTopicDTO>) : Promise<Topic> => {
    const rawMongooseData = await mongooseModal.findByIdAndUpdate(id,data,{new:true,runValidators:true});
    return mapToTopic(rawMongooseData?.toObject());
  }
};