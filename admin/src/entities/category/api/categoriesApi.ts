import { sampleReply } from "@/shared/lib/sampleReply";
import type { Category } from "../types/category";

let _categories: Category[] = [
  { id: "drama", name: "Drama", titleCount: 2 },
  { id: "mystery", name: "Mystery", titleCount: 1 },
  { id: "thriller", name: "Thriller", titleCount: 2 },
  { id: "family", name: "Family", titleCount: 4 },
  { id: "adventure", name: "Adventure", titleCount: 2 },
  { id: "comedy", name: "Comedy", titleCount: 1 },
  { id: "sci-fi", name: "Sci-fi", titleCount: 1 },
];

export function fetchCategories(): Promise<Category[]> {
  return sampleReply(_categories);
}

export function saveCategories(categories: Category[]): Promise<void> {
  _categories = categories;
  return sampleReply(undefined);
}
