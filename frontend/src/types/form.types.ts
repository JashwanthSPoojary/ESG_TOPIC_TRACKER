export interface TopicList {
    id?: string; 
    name: string;
    code: string;
    desc: string;
    type: string;
    frameworkReferences: {
        id?: string; 
        type: string;
        code: string;
        desc: string;
    }[];
    subtopics: {
        id?: string; 
        name: string;
        code: string;
        desc:string
    }[];
}
