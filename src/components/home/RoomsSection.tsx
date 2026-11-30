import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RoomCard } from "@/components/rooms/RoomCard";
import { roomTypes } from "@/data/rooms";
import { Button } from "@/components/ui/Button";

export function RoomsSection() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Accommodation"
        title="Rooms & Sharing Options"
        description="Single, double, and triple sharing where offered. Pricing and availability are shared on enquiry — not listed here until confirmed by management."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {roomTypes.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
      <div className="mt-8 text-center">
        <Button href="/rooms" variant="secondary">
          View all room details
        </Button>
      </div>
    </Section>
  );
}