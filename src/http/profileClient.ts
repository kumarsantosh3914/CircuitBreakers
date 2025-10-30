import axios from "axios";
import { config } from "../config";

export async function fetchProfile(id: string) {
    const url = `${config.profileBaseUrl}/profiles/${id}`;
    const { data } = await axios.get(url, { timeout: 1000 });
    return data as { id: string; name: string; bio: string };
}