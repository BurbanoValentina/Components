import StepProgress from "@/components/StepProgress";
import SidePanel from "@/components/SidePanel";
import FormReviewCard from "@/components/FormReviewCard";
import ApplicationReviewCard from "@/components/ApplicationReviewCard";
import PaymentPanel from "@/components/PaymentPanel";

export default function Home() {
  return (
    <div className="min-h-screen p-3 bg-slate-100 sm:p-4 lg:p-6">

      {/* Step progress bar */}
      <div className="max-w-4xl mx-auto mb-3 sm:mb-4">
        <StepProgress />
      </div>

      {/* Main layout */}
      <div className="grid max-w-4xl grid-cols-1 gap-3 mx-auto md:grid-cols-3 sm:gap-4">

        {/* SidePanel: ocupa 2 filas en md+ */}
        <div className="md:col-span-1 md:row-span-2">
          <SidePanel />
        </div>

        {/* Cards de revisión: lado a lado en md+, apiladas en mobile */}
        <div className="grid grid-cols-1 gap-3 md:col-span-2 sm:grid-cols-2 sm:gap-4">
          <FormReviewCard />
          <ApplicationReviewCard />
        </div>

        {/* Payment Panel: ocupa las 2 columnas de la derecha en md+ */}
        <div className="md:col-span-2">
          <PaymentPanel />
        </div>

      </div>
    </div>
  );
}
