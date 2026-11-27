import { Client, Users } from "node-appwrite";

export const client = new Client()
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.NEXT_PUBLIC_PROJECTID)
  .setKey(process.env.APPWRITE_API_KEY);

export const AllUsers = new Users(client);
