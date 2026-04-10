import { auth } from "@/auth";

export async function getAllProductService() {
    const session = await auth();
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products`, {
        headers: {
            Authorization: `Bearer ${session?.user?.token}`,
        }
    });
}