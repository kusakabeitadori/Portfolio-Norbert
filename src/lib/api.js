export async function envoyerMessage(payload) {
  await new Promise((resolve) => setTimeout(resolve, 450));
  return { success: true, payload };
}
