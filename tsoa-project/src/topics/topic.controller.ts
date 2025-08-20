import {
  Body,
  Controller,
  Get,
  Path,
  Post,
  Put,
  Route,
  SuccessResponse,
  UploadedFile,
} from "tsoa";
import { TopicsService } from "./topicsService";
import { CreateTopicDTO, Topic, UpdateTopicDTO } from "./topic.types";

@Route("topics")
export class TopicsController extends Controller {
  @SuccessResponse("200", "Fetched")
  @Get()
  public async getTopics(): Promise<Topic[]> {
    try {
      return new TopicsService().getTopics();
    } catch (error) {
      this.setStatus(500);
      console.log(error);
      throw new Error("Internal Server Error: DB unavailable");
    }
  }

  @SuccessResponse("201", "Created")
  @Post()
  public async createTopic(
    @Body() requestBody: CreateTopicDTO
  ): Promise<Topic> {
    try {
      return new TopicsService().createTopic(requestBody);
    } catch (error:any) {
      if(error.code ===11000){
        this.setStatus(409);
        throw new Error("Topic already exists");
      }
      this.setStatus(500);
      console.log(error);
      throw new Error("Internal Server Error: DB unavailable");
    }
  }
  @SuccessResponse("200", "Updated")
  @Put("{topicId}")
  public async updateTopic(
    @Path() topicId: string,
    @Body() requestBody: Partial<UpdateTopicDTO>
  ): Promise<Topic> {
    try {
      return new TopicsService().updateTopic(topicId, requestBody);
    } catch (error) {
      this.setStatus(500);
      console.log(error);
      throw new Error("Internal Server Error: DB unavailable");
    }
  }
  @SuccessResponse("200", "Uploaded")
  @Post("upload")
  public async uploadTopic(@UploadedFile() file:Express.Multer.File):Promise<Topic[]> {
    try {
      return new TopicsService().uploadTopic(file);
    } catch (error:any) {
      if(error.code ===11000){
        this.setStatus(409);
        throw new Error("Topic already exists");
      }
      this.setStatus(500);
      console.log(error);
      throw new Error("Internal Server Error: DB unavailable");
    }
  }
}
