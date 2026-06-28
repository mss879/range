import { getInquiries } from "@/lib/admin-data";
import InquiryCard from "@/components/admin/InquiryCard";

export const dynamic = "force-dynamic";

export default async function InquiriesPage() {
  const inquiries = await getInquiries();
  const unhandled = inquiries.filter((i) => !i.handled).length;

  return (
    <div>
      <header className="mb-8">
        <p className="eyebrow">Client Services</p>
        <h1 className="mt-2 font-display text-4xl font-light">Inquiries</h1>
        <p className="mt-3 text-sm text-stone">
          {inquiries.length} total · {unhandled} awaiting reply
        </p>
      </header>

      {inquiries.length === 0 ? (
        <div className="border border-line bg-cloud py-24 text-center">
          <p className="font-display text-2xl text-stone">No inquiries yet.</p>
          <p className="mt-3 text-sm text-stone">
            Messages submitted through the contact form will appear here.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {inquiries.map((inquiry) => (
            <InquiryCard key={inquiry.id} inquiry={inquiry} />
          ))}
        </div>
      )}
    </div>
  );
}
