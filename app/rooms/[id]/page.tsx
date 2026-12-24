import { RoomDetailContent } from "@/components/RoomDetailContent";
import { SiteHeader } from "@/components/SiteHeader";

export const instant = false;

const RoomPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <>
      <SiteHeader />
      <RoomDetailContent id={id} />
    </>
  );
};

export default RoomPage;
