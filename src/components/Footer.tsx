"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Phone, MapPin, MessageSquare, ArrowUp, ArrowUpRight, ShieldAlert, QrCode, Copy, Check, X, Maximize2, Luggage, Ticket, Clock3 } from "lucide-react";
import styles from "./Footer.module.css";

export const Footer: React.FC = () => {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [showQrModal, setShowQrModal] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const qrButtonRef = useRef<HTMLButtonElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const upiId = "Q130365640@ybl";
  const directWhatsAppUrl = `https://wa.me/917488202225?text=${encodeURIComponent(
    "Hello Maa Laxmi Travels, I want to inquire about Gopalganj bus tickets."
  )}`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Maa Laxmi Travels, Maa Laxmi Complex, Banjari Pokhara, Shiv Mandir, Gopalganj, Bihar"
  )}`;

  useEffect(() => () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const trigger = qrButtonRef.current;
    if (!showQrModal || !dialog) return;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [showQrModal]);

  const handleCopyUpi = async () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    try {
      await navigator.clipboard.writeText(upiId);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    copyTimerRef.current = setTimeout(() => setCopyState("idle"), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  // Social Media Links
  const socialLinks = [
    {
      name: "YouTube",
      url: "https://youtube.com/@maalaxmitravelsgopalganj?si=di2Jzu5EfqvmiHR5",
      hoverBg: "hover:bg-red-600 hover:border-red-500 hover:text-white",
      color: "text-red-500",
      svg: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/share/1BcXWo5BkJ/",
      hoverBg: "hover:bg-blue-600 hover:border-blue-500 hover:text-white",
      color: "text-blue-500",
      svg: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      url: directWhatsAppUrl,
      hoverBg: "hover:bg-emerald-600 hover:border-emerald-500 hover:text-white",
      color: "text-emerald-500",
      svg: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      ),
    },
  ];

  return (
    <footer id="contact" className={styles.footer} aria-label="Maa Laxmi Travels contact and information">
      <div className={styles.container}>
        <div className={styles.bookingStrip}>
          <div>
            <p className={styles.eyebrow}><span className={styles.routeDot} /> LET’S GET YOU ON YOUR WAY</p>
            <h2 className={styles.bookingTitle}>Your next journey <span>starts here.</span></h2>
            <p className={styles.bookingDescription}>Routes, seats or bookings — we’re just a call away.</p>
          </div>
          <div className={styles.contactActions}>
            <a href="tel:7488202225" className={styles.callButton}>
              <Phone size={19} aria-hidden="true" />
              <span><small>CALL FOR BOOKINGS</small><strong>7488202225</strong></span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
            <a href={directWhatsAppUrl} target="_blank" rel="noopener noreferrer" className={styles.whatsappButton}>
              <MessageSquare size={19} aria-hidden="true" /><span>WhatsApp us</span><ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.brandColumn}>
            <div className={styles.brand}>
              <Image src="/bus-ticket-logo.png" alt="Maa Laxmi Travels logo" width={58} height={58} className={styles.logo} />
              <div><p className={styles.brandName}>MAA LAXMI <span>TRAVELS</span></p><p className={styles.devotion}>🙏 जय माता दी</p></div>
            </div>
            <p className={styles.brandDescription}>Bringing people and places closer.<br />Daily AC seater & sleeper bus services from Gopalganj.</p>
            <p className={styles.socialLabel}>Stay connected</p>
            <div className={styles.socialLinks}>
              {socialLinks.map((item) => (
                <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit Maa Laxmi Travels on ${item.name}`} title={item.name} className={styles.socialLink}>
                  <span aria-hidden="true">{item.svg}</span><span>{item.name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className={styles.officeColumn}>
            <h3 className={styles.columnHeading}><MapPin size={17} aria-hidden="true" /> Visit our office</h3>
            <p className={styles.officeName}>A local team.<br /> A familiar place.</p>
            <address className={styles.address}>Maa Laxmi Complex, Banjari Pokhara,<br />Shiv Mandir, Gopalganj, Bihar</address>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={styles.directions}>Find us on Google Maps <ArrowUpRight size={16} aria-hidden="true" /></a>
            <p className={styles.proprietor}>Proprietor <span>Raju Kumar Singh</span></p>
          </div>

          <div className={styles.paymentCard}>
            <div className={styles.paymentHeading}><span className={styles.paymentIcon}><QrCode size={18} aria-hidden="true" /></span><div><h3>Easy UPI payments</h3><p>PhonePe & any UPI app</p></div><span className={styles.upiBadge}>UPI</span></div>
            <div className={styles.paymentBody}>
              <button ref={qrButtonRef} type="button" onClick={() => setShowQrModal(true)} className={styles.qrPreview} aria-label="Enlarge payment QR code">
                <Image src="/maa-laxmi-phonepe-qr.jpg" alt="Maa Laxmi Travels PhonePe payment QR code" width={706} height={990} sizes="120px" className={styles.qrImage} />
                <span className={styles.enlargeLabel}><Maximize2 size={12} aria-hidden="true" /> Enlarge QR</span>
              </button>
              <div className={styles.paymentDetails}>
                <p className={styles.scanTitle}>Scan to pay</p>
                <p className={styles.payee}>Maa Laxmi Travels</p>
                <label htmlFor="footer-upi-id" className={styles.upiLabel}>UPI ID</label>
                <input id="footer-upi-id" className={styles.upiValue} readOnly value={upiId} onFocus={(event) => event.currentTarget.select()} />
                <button type="button" onClick={handleCopyUpi} className={styles.copyButton}>
                  {copyState === "copied" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}{copyState === "copied" ? "Copied!" : "Copy UPI ID"}
                </button>
              </div>
            </div>
            <p className={styles.copyStatus} role="status">{copyState === "error" ? "Couldn’t copy. Select the UPI ID above to copy it manually." : copyState === "copied" ? "UPI ID copied to clipboard." : ""}</p>
          </div>
        </div>

        <div className={styles.travelInfo}>
          <h3>Before you travel</h3>
          <ul>
            <li><Luggage size={17} aria-hidden="true" /><span>Luggage charges extra</span></li>
            <li><ShieldAlert size={17} aria-hidden="true" /><span>Beware of brokers</span></li>
            <li><Ticket size={17} aria-hidden="true" /><span>Tickets are non-refundable<br className={styles.desktopBreak} /> and non-transferable</span></li>
            <li><Clock3 size={17} aria-hidden="true" /><span>Cancel tickets at least<br className={styles.desktopBreak} /> 24 hours in advance</span></li>
          </ul>
        </div>

        <div className={styles.bottomBar}>
          <p>© 2026 <span>Maa Laxmi Travels Gopalganj.</span> All rights reserved.</p>
          <button type="button" onClick={scrollToTop} className={styles.backToTop}>Back to top <span><ArrowUp size={17} aria-hidden="true" /></span></button>
        </div>
      </div>

      <dialog ref={dialogRef} className={styles.qrDialog} aria-labelledby="footer-qr-title" onClose={() => setShowQrModal(false)}>
        {showQrModal && <div className={styles.modalContent}>
          <button type="button" autoFocus onClick={() => setShowQrModal(false)} className={styles.closeModal} aria-label="Close payment QR code"><X size={20} /></button>
          <p className={styles.modalEyebrow}>MAA LAXMI TRAVELS</p>
          <h2 id="footer-qr-title">Scan & pay</h2>
          <p className={styles.modalDescription}>Use PhonePe or any UPI app.</p>
          <div className={styles.modalQr}><Image src="/maa-laxmi-phonepe-qr.jpg" alt="Maa Laxmi Travels payment QR code, UPI ID Q130365640@ybl" fill sizes="300px" className={styles.modalQrImage} /></div>
          <div className={styles.modalCopyRow}><span><small>UPI ID</small><strong>{upiId}</strong></span><button type="button" onClick={handleCopyUpi} className={styles.copyButton}>{copyState === "copied" ? <Check size={15} /> : <Copy size={15} />}{copyState === "copied" ? "Copied!" : "Copy"}</button></div>
          <p className={styles.modalStatus} role="status">{copyState === "error" ? "Couldn’t copy. Copy the UPI ID manually." : copyState === "copied" ? "UPI ID copied to clipboard." : ""}</p>
        </div>}
      </dialog>
    </footer>
  );
};
