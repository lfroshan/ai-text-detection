import { OpenAIEmbeddings } from "@langchain/openai";
import { Document } from "@langchain/core/documents";
import fs from "fs";
import path from "path";
import config from "../config.js";

// Simple text splitter implementation since the LangChain import is not working
class SimpleTextSplitter {
  constructor(
    private chunkSize: number = 800,
    private chunkOverlap: number = 100
  ) {}

  async createDocuments(texts: string[]): Promise<Document[]> {
    const documents: Document[] = [];

    for (const text of texts) {
      const chunks = this.splitText(text);
      for (const chunk of chunks) {
        documents.push(new Document({ pageContent: chunk }));
      }
    }

    return documents;
  }

  private splitText(text: string): string[] {
    const chunks: string[] = [];
    let start = 0;

    while (start < text.length) {
      let end = start + this.chunkSize;

      if (end < text.length) {
        // Try to break at a sentence or word boundary
        const lastSentence = text.lastIndexOf(".", end);
        const lastSpace = text.lastIndexOf(" ", end);

        if (lastSentence > start + this.chunkSize / 2) {
          end = lastSentence + 1;
        } else if (lastSpace > start + this.chunkSize / 2) {
          end = lastSpace;
        }
      }

      chunks.push(text.slice(start, end).trim());
      start = end - this.chunkOverlap;
    }

    return chunks.filter((chunk) => chunk.length > 0);
  }
}

// Simple in-memory vector store implementation
class SimpleVectorStore {
  private documents: Document[] = [];
  private embeddings: OpenAIEmbeddings;

  constructor(documents: Document[], embeddings: OpenAIEmbeddings) {
    this.documents = documents;
    this.embeddings = embeddings;
  }

  static async fromDocuments(
    documents: Document[],
    embeddings: OpenAIEmbeddings
  ): Promise<SimpleVectorStore> {
    return new SimpleVectorStore(documents, embeddings);
  }

  async similaritySearch(query: string, k: number = 3): Promise<Document[]> {
    // For simplicity, return the first k documents
    // In a real implementation, you would compute embeddings and find similar ones
    return this.documents.slice(0, k);
  }

  asRetriever(k: number = 3) {
    return {
      getRelevantDocuments: async (query: string) => {
        return this.similaritySearch(query, k);
      },
    };
  }
}

export class VectorStoreService {
  private static instance: VectorStoreService;
  private vectorStore: SimpleVectorStore | null = null;
  private embeddings: OpenAIEmbeddings;

  private constructor() {
    this.embeddings = new OpenAIEmbeddings({
      openAIApiKey: config.openAPIKey,
    });
  }

  public static getInstance(): VectorStoreService {
    if (!VectorStoreService.instance) {
      VectorStoreService.instance = new VectorStoreService();
    }
    return VectorStoreService.instance;
  }

  public async createVectorStore(): Promise<SimpleVectorStore> {
    if (this.vectorStore) {
      return this.vectorStore;
    }

    const docsPath = path.resolve("./docs");
    const textFiles = fs
      .readdirSync(docsPath)
      .filter((f) => f.endsWith(".txt"));

    let docs: Document[] = [];

    for (const file of textFiles) {
      const content = fs.readFileSync(path.join(docsPath, file), "utf8");
      const splitter = new SimpleTextSplitter(800, 100);

      const splitDocs = await splitter.createDocuments([content]);
      docs = docs.concat(splitDocs);
    }

    this.vectorStore = await SimpleVectorStore.fromDocuments(
      docs,
      this.embeddings
    );
    return this.vectorStore;
  }

  public async getRetriever(k: number = 3) {
    if (!this.vectorStore) {
      await this.createVectorStore();
    }
    return this.vectorStore!.asRetriever(k);
  }

  public async searchSimilarDocuments(
    query: string,
    k: number = 3
  ): Promise<Document[]> {
    if (!this.vectorStore) {
      await this.createVectorStore();
    }
    return this.vectorStore!.similaritySearch(query, k);
  }
}
