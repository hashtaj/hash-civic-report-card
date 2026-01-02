import { getAllEntities } from "@/services/data-service";
import { BrowseClient } from "./browse-client";

export const dynamic = 'force-dynamic'; // Ensure we get fresh data if DB changes

export default async function BrowsePage() {
    const entities = await getAllEntities();

    return <BrowseClient entities={entities} />;
}
