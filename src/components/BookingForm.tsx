"use client";

import React, { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Phone, MapPin, Navigation, Calendar, Snowflake, Armchair, Bed, Home, FileText, MessageSquare, AlertCircle, Plus, Minus, ArrowRight, ArrowUpRight, BusFront, Check } from "lucide-react";
import { bookingFormSchema, BookingFormData, BookingSubmissionData } from "@/types/booking";
import styles from "./BookingForm.module.css";

interface BookingFormProps { onSuccess: (data: BookingSubmissionData) => void; }

function Field({ id, label, required = true, error, children, hint }: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode; hint?: string }) {
  return <div className={styles.field}>
    <div className={styles.labelRow}><label htmlFor={id}>{label}{required ? <span className={styles.required}> *</span> : <span className={styles.optional}> Optional</span>}</label>{hint && <span id={`${id}-hint`} className={styles.hint}>{hint}</span>}</div>
    <div className={`${styles.inputWrap} ${error ? styles.invalid : ""}`}>{children}</div>
    {error && <p id={`${id}-error`} className={styles.error} role="alert"><AlertCircle size={13} aria-hidden="true" />{error}</p>}
  </div>;
}

function SectionHeading({ number, title, description, id }: { number: string; title: string; description: string; id: string }) {
  return <div className={styles.sectionHeading}><span className={styles.sectionNumber}>{number}</span><div><h3 id={id}>{title}</h3><p>{description}</p></div></div>;
}

export const BookingForm: React.FC<BookingFormProps> = ({ onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const todayStr = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const whatsAppNumber = "917488202225";
  const { register, handleSubmit, setValue, control, trigger, formState: { errors } } = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      fullName: "", mobileNumber: "", pickupLocation: "Gopalganj", destination: "Delhi", journeyDate: todayStr,
      seaterCount: 1, sleeperCount: 0, busType: "AC Luxury", gender: "Male", pickupAddress: "", additionalNotes: "",
    },
  });
  const [selectedGender, seaterDisplay = 0, sleeperDisplay = 0, pickupLocation, destination, journeyDate] = useWatch({ control, name: ["gender", "seaterCount", "sleeperCount", "pickupLocation", "destination", "journeyDate"] });
  const totalSeatsSelected = seaterDisplay + sleeperDisplay;
  const popularRoutes = ["Delhi", "Jaipur", "Siliguri", "Lucknow", "Agra", "Nagpur", "Bangalore"];
  const dateValue = journeyDate ? new Date(`${journeyDate}T12:00:00`) : null;
  const formattedDate = dateValue && !Number.isNaN(dateValue.getTime()) ? dateValue.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Choose a date";
  const fieldA11y = (name: keyof BookingFormData) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": [name === "mobileNumber" ? "mobileNumber-hint" : null, errors[name] ? `${name}-error` : null].filter(Boolean).join(" ") || undefined,
  });
  const handleRouteSelect = (to: string) => {
    setValue("pickupLocation", "Gopalganj", { shouldValidate: true, shouldDirty: true });
    setValue("destination", to, { shouldValidate: true, shouldDirty: true });
  };
  const handleCountChange = (name: "seaterCount" | "sleeperCount", value: number) => {
    setValue(name, Math.max(0, Math.min(20, value)), { shouldDirty: true });
    void trigger(["seaterCount", "sleeperCount"]);
  };
  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 600));

    const seatsFormatted = `${data.seaterCount > 0 ? `${data.seaterCount} Seat(s) 💺` : ""}${
      data.seaterCount > 0 && data.sleeperCount > 0 ? " + " : ""
    }${data.sleeperCount > 0 ? `${data.sleeperCount} Sleeper(s) 🛌` : ""}`;

    const rawMessage = `*🚌 MAA LAXMI TRAVELS - FULL CUSTOMER TICKET BOOKING*
---------------------------------------------
👤 *Customer Full Name:* ${data.fullName}
📱 *Mobile Number:* ${data.mobileNumber}
📍 *From (Pickup Location):* ${data.pickupLocation}
🏁 *To (Destination City):* ${data.destination}
📅 *Date of Journey / Visit:* ${data.journeyDate}
💺 *Total Seat / Sleeper:* ${seatsFormatted}
🚌 *Bus Coach Category:* AC Luxury Seater/Sleeper Express
👤 *Gender:* ${data.gender}
🏠 *Full Pickup Address:* ${data.pickupAddress}
${data.additionalNotes ? `📝 *Additional Notes / Requests:* ${data.additionalNotes}` : ""}
---------------------------------------------
🙏 *Maa Laxmi Travels Gopalganj*
📞 *Operator Contact:* 7488202225
🌐 *Website:* www.maalaxmitravels.in`;

    const whatsAppUrl = `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(rawMessage)}`;

    const submission: BookingSubmissionData = {
      ...data,
      busType: "AC Luxury",
      submittedAt: new Date().toLocaleString(),
      whatsAppUrl,
    };

    setIsSubmitting(false);

    window.open(whatsAppUrl, "_blank");
    onSuccess(submission);
  };

  return (
    <section id="booking-form" className={styles.section} aria-labelledby="booking-title">
      <div className={styles.container}>
        <header className={styles.heading}>
          <div><p className={styles.eyebrow}><span /> MAA LAXMI TRAVELS · GOPALGANJ</p><h2 id="booking-title">Let’s plan your <span>next journey.</span></h2><p className={styles.intro}>Choose your route and seats. Share your booking enquiry with us on WhatsApp.</p></div>
          <div className={styles.coachBadge}><BusFront size={22} aria-hidden="true" /><span>Travel your way<small>AC seater & sleeper coaches</small></span></div>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.layout} noValidate>
          <div className={styles.formCard}>
            <div className={styles.formTopline}><span>Passenger booking details</span><small><span className={styles.required}>*</span> Required fields</small></div>

            <section className={styles.formSection} aria-labelledby="passenger-heading">
              <SectionHeading number="01" id="passenger-heading" title="Passenger details" description="Tell us who’s travelling." />
              <div className={styles.twoColumns}>
                <Field id="fullName" label="Full name" error={errors.fullName?.message}><User aria-hidden="true" /><input id="fullName" autoComplete="name" placeholder="Enter passenger’s full name" {...register("fullName")} {...fieldA11y("fullName")} /></Field>
                <Field id="mobileNumber" label="Mobile number" hint="10 digits" error={errors.mobileNumber?.message}><Phone aria-hidden="true" /><input id="mobileNumber" type="tel" autoComplete="tel-national" inputMode="numeric" maxLength={10} placeholder="Your mobile number" {...register("mobileNumber", { onChange: (event) => setValue("mobileNumber", event.target.value.replace(/[^0-9]/g, ""), { shouldValidate: true }) })} {...fieldA11y("mobileNumber")} /></Field>
              </div>
              <fieldset className={styles.genderField}><legend>Gender <span className={styles.required}>*</span></legend><div className={styles.genderOptions}>
                {(["Male", "Female", "Other"] as const).map((gender) => <label key={gender} className={`${styles.genderOption} ${selectedGender === gender ? styles.genderSelected : ""}`}><input type="radio" value={gender} {...register("gender")} {...fieldA11y("gender")} /><span>{gender}</span>{selectedGender === gender && <Check size={13} aria-hidden="true" />}</label>)}
              </div>{errors.gender && <p id="gender-error" className={styles.error} role="alert">{errors.gender.message}</p>}</fieldset>
            </section>

            <section className={styles.formSection} aria-labelledby="journey-heading">
              <SectionHeading number="02" id="journey-heading" title="Your journey" description="Choose where and when you’d like to travel." />
              <div className={styles.popularRoutes}><p>Popular from Gopalganj</p><div>{popularRoutes.map((city) => <button type="button" key={city} aria-pressed={pickupLocation === "Gopalganj" && destination === city} onClick={() => handleRouteSelect(city)} className={styles.routeChip}>{city}<ArrowUpRight size={12} aria-hidden="true" /></button>)}</div></div>
              <div className={styles.journeyColumns}>
                <Field id="pickupLocation" label="From" error={errors.pickupLocation?.message}><MapPin aria-hidden="true" /><input id="pickupLocation" placeholder="Boarding city" {...register("pickupLocation")} {...fieldA11y("pickupLocation")} /></Field>
                <Field id="destination" label="To" error={errors.destination?.message}><Navigation aria-hidden="true" /><input id="destination" placeholder="Destination city" {...register("destination")} {...fieldA11y("destination")} /></Field>
                <Field id="journeyDate" label="Journey date" error={errors.journeyDate?.message}><Calendar aria-hidden="true" /><input id="journeyDate" type="date" min={todayStr} {...register("journeyDate")} {...fieldA11y("journeyDate")} /></Field>
              </div>
              <div className={styles.boardingField}><Field id="pickupAddress" label="Boarding point / pickup address" error={errors.pickupAddress?.message}><Home aria-hidden="true" /><textarea id="pickupAddress" rows={2} autoComplete="street-address" placeholder="Add your boarding stop, landmark or full pickup address" {...register("pickupAddress")} {...fieldA11y("pickupAddress")} /></Field></div>
            </section>

            <section className={styles.formSection} aria-labelledby="seats-heading">
              <SectionHeading number="03" id="seats-heading" title="Seats & preferences" description="Choose seat or sleeper quantities for your group." />
              <input type="hidden" {...register("seaterCount", { valueAsNumber: true })} />
              <input type="hidden" {...register("sleeperCount", { valueAsNumber: true })} />
              <input type="hidden" {...register("busType")} />
              <div className={styles.seatGrid}>
                {([{ name: "seaterCount", label: "Seater", description: "Pushback seats", value: seaterDisplay, Icon: Armchair }, { name: "sleeperCount", label: "Sleeper", description: "Sleeper berths", value: sleeperDisplay, Icon: Bed }] as const).map(({ name, label, description, value, Icon }) => <div key={name} className={styles.seatCard} role="group" aria-labelledby={`${name}-label`} aria-describedby={errors.seaterCount || errors.sleeperCount ? "seat-count-error" : undefined}>
                  <div className={styles.seatTitle}><span className={styles.seatIcon}><Icon size={19} aria-hidden="true" /></span><div><h4 id={`${name}-label`}>{label}</h4><p>{description}</p></div></div>
                  <div className={styles.stepper}><button type="button" aria-label={`Remove ${label.toLowerCase()}`} disabled={value === 0} onClick={() => handleCountChange(name, value - 1)}><Minus size={16} aria-hidden="true" /></button><output aria-live="polite" aria-label={`${label} count`}>{value}</output><button type="button" aria-label={`Add ${label.toLowerCase()}`} disabled={value === 20} onClick={() => handleCountChange(name, value + 1)}><Plus size={16} aria-hidden="true" /></button></div>
                </div>)}
              </div>
              {(errors.seaterCount || errors.sleeperCount) && <p id="seat-count-error" className={styles.error} role="alert"><AlertCircle size={14} aria-hidden="true" />{errors.seaterCount?.message || errors.sleeperCount?.message}</p>}
              <div className={styles.coachNote}><Snowflake size={15} aria-hidden="true" /><span>AC Luxury Coach</span><span className={styles.seatTotal}>{totalSeatsSelected} {totalSeatsSelected === 1 ? "seat / berth" : "seats / berths"} selected</span></div>
              <Field id="additionalNotes" label="Anything else we should know?" required={false}><FileText aria-hidden="true" /><textarea id="additionalNotes" rows={2} placeholder="Berth preference, luggage details or any special requests" {...register("additionalNotes")} /></Field>
            </section>
          </div>

          <aside className={styles.sidebar} aria-label="Journey summary">
            <div className={styles.summaryCard}>
              <div className={styles.summaryTop}><span>YOUR JOURNEY</span><BusFront size={21} aria-hidden="true" /></div>
              <div className={styles.routeSummary} aria-live="polite" aria-atomic="true"><div><span className={styles.startDot} /><small>FROM</small><strong>{pickupLocation || "Boarding city"}</strong></div><div><span className={styles.endDot} /><small>TO</small><strong>{destination || "Destination city"}</strong></div></div>
              <dl className={styles.summaryDetails}><div><dt><Calendar size={15} aria-hidden="true" /> Journey date</dt><dd>{formattedDate}</dd></div><div><dt><Armchair size={15} aria-hidden="true" /> Seater</dt><dd>{seaterDisplay} {seaterDisplay === 1 ? "seat" : "seats"}</dd></div><div><dt><Bed size={15} aria-hidden="true" /> Sleeper</dt><dd>{sleeperDisplay} {sleeperDisplay === 1 ? "berth" : "berths"}</dd></div><div><dt><Snowflake size={15} aria-hidden="true" /> Coach</dt><dd>AC Luxury</dd></div></dl>
              <div className={styles.summaryTotal}><span>Total seats & berths</span><strong aria-live="polite">{totalSeatsSelected.toString().padStart(2, "0")}</strong></div>
              <button type="submit" disabled={isSubmitting} className={styles.submitButton}><MessageSquare size={18} aria-hidden="true" /><span>{isSubmitting ? "Opening WhatsApp…" : "Continue on WhatsApp"}</span>{!isSubmitting && <ArrowUpRight size={17} aria-hidden="true" />}</button>
              <p className={styles.submitHint}>Opens a pre-filled message.<br />Review your details before sending.</p>
            </div>
            <div className={styles.nextSteps}><h3>What happens next?</h3><p><span>1</span> Share your enquiry on WhatsApp.</p><p><span>2</span> Our team confirms availability and booking details.</p></div>
            <a href="tel:7488202225" className={styles.helpLink}><span className={styles.helpIcon}><Phone size={17} aria-hidden="true" /></span><span><small>Need a hand with booking?</small><strong>7488202225</strong></span><ArrowRight size={17} aria-hidden="true" /></a>
          </aside>
        </form>
      </div>
    </section>
  );
};
