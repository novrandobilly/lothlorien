"use client";

import React, { useEffect, useEffectEvent, useRef, useState } from "react";
import { lostCustomersCopy, sampleBusinesses } from "@/components/retention/constants";
import { LostCustomers } from "@/components/retention/LostCustomers";
import { lostValue } from "@/components/retention/lost-value";
import type { BusinessId, Customer } from "@/components/retention/types";
import { ActionButton } from "@/components/ui/ActionButton";
import { localePath, type Locale } from "@/lib/i18n";
import { demoCopy, SCENE_LIGHT, SCENES, type SceneId } from "../constants";
import { CustomerHistory } from "./CustomerHistory";
import { DemoHeader } from "./DemoHeader";
import { NothingApproved } from "./NothingApproved";
import { OfflineNote } from "./OfflineNote";
import { ReturnedCustomers } from "./ReturnedCustomers";
import { TodaysGreetings } from "./TodaysGreetings";

const GREETINGS_PER_DAY = 3;

/** Kept in the browser history, so the phone's back gesture returns to the previous screen. */
interface DemoStep {
  scene: SceneId;
  isTidy: boolean;
}

const FIRST_STEP: DemoStep = { scene: "lost", isTidy: false };

const businessPath: Record<BusinessId, string> = { tennis: "/demo", supplier: "/demo/supplier" };

/** The chosen customer first, then whoever is worth the most. */
function pickGreetings(customers: Customer[], selectedId: string): Customer[] {
  const byValue = [...customers].sort((a, b) => lostValue(b) - lostValue(a));
  const selected = byValue.filter((customer) => customer.id === selectedId);
  const others = byValue.filter((customer) => customer.id !== selectedId);
  return [...selected, ...others].slice(0, GREETINGS_PER_DAY);
}

interface DemoPlayerProps {
  locale: Locale;
  initialBusiness: BusinessId;
}

export function DemoPlayer({ locale, initialBusiness }: DemoPlayerProps) {
  const [businessId, setBusinessId] = useState(initialBusiness);
  const business = sampleBusinesses[businessId];
  const [{ scene, isTidy }, setStep] = useState(FIRST_STEP);
  const [selectedId, setSelectedId] = useState(business.lost[0].id);
  const [approvedIds, setApprovedIds] = useState<string[]>([]);

  const copy = demoCopy[locale];
  const light = SCENE_LIGHT[scene];
  const selected = business.lost.find((customer) => customer.id === selectedId) ?? business.lost[0];
  const greetings = pickGreetings(business.lost, selected.id);
  const approved = greetings.filter((customer) => approvedIds.includes(customer.id));

  // Each scene is a new screen: start at its top and hand the heading to screen readers.
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    headingRef.current?.focus({ preventScroll: true });
  }, [scene, businessId, isTidy]);

  const heading = (text: string) => (
    <h1
      ref={headingRef}
      tabIndex={-1}
      className="display max-w-[18ch] text-[clamp(1.875rem,4.4vw,3.5rem)] outline-none"
    >
      {text}
    </h1>
  );

  const openStep = (nextScene: SceneId, nextIsTidy = false) => {
    const step: DemoStep = { scene: nextScene, isTidy: nextIsTidy };
    setStep(step);
    window.history.pushState({ demoStep: step }, "");
  };
  useEffect(() => {
    const onPopState = (event: PopStateEvent) => setStep(event.state?.demoStep ?? FIRST_STEP);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const restart = (nextBusiness: BusinessId) => {
    setBusinessId(nextBusiness);
    setSelectedId(sampleBusinesses[nextBusiness].lost[0].id);
    setApprovedIds([]);
    setStep(FIRST_STEP);
  };

  const changeBusiness = (nextBusiness: BusinessId) => {
    if (nextBusiness === businessId) return;
    restart(nextBusiness);
    // Keeps the address shareable without a page load, so switching also works offline.
    window.history.replaceState(null, "", localePath(locale, businessPath[nextBusiness]));
  };

  const selectCustomer = (customerId: string) => {
    setSelectedId(customerId);
    setApprovedIds([]);
    openStep("history");
  };

  // The homepage links to a customer's story, for example /demo#hendra.
  const openLinkedCustomer = useEffectEvent(() => {
    const linkedId = window.location.hash.slice(1);
    if (business.lost.some((customer) => customer.id === linkedId)) selectCustomer(linkedId);
  });
  useEffect(() => {
    const timer = window.setTimeout(() => openLinkedCustomer());
    return () => window.clearTimeout(timer);
  }, []);

  const toggleApproval = (customerId: string) =>
    setApprovedIds((ids) =>
      ids.includes(customerId) ? ids.filter((id) => id !== customerId) : [...ids, customerId],
    );

  const goBack = () => {
    if (scene === "history" && isTidy) openStep("history");
    else openStep(SCENES[SCENES.indexOf(scene) - 1]);
  };

  const nextAction: Partial<Record<SceneId, { label: string; run: () => void; isShortcut?: boolean }>> = {
    history: isTidy
      ? { label: copy.history.next, run: () => openStep("greetings") }
      : { label: copy.history.open, run: () => openStep("history", true) },
    greetings:
      approved.length > 0
        ? { label: copy.greetings.next, run: () => openStep("returned") }
        : {
            label: copy.greetings.approveAll,
            isShortcut: true,
            run: () => setApprovedIds(greetings.map((customer) => customer.id)),
          },
  };
  const next = nextAction[scene];

  return (
    <div
      data-light={light}
      className="flex min-h-dvh flex-col text-[17px] leading-normal transition-[background-color,color] duration-700 ease-out"
    >
      <DemoHeader
        locale={locale}
        business={businessId}
        scene={scene}
        isDark={light === "night" || light === "dusk"}
        path={businessPath[businessId]}
        onBusinessChange={changeBusiness}
        onSceneChange={openStep}
      />

      <main
        key={`${businessId}-${scene}`}
        className="enter-rise mx-auto w-full max-w-7xl flex-1 px-5 pt-10 pb-10 sm:px-8 lg:px-12 lg:pt-16"
      >
        {scene === "lost" && (
          <LostCustomers
            business={business}
            locale={locale}
            onSelect={selectCustomer}
            heading={heading(lostCustomersCopy[locale].title)}
          />
        )}
        {scene === "history" && (
          <CustomerHistory customer={selected} locale={locale} isTidy={isTidy} renderHeading={heading} />
        )}
        {scene === "greetings" && (
          <TodaysGreetings
            customers={greetings}
            approvedIds={approvedIds}
            locale={locale}
            onToggle={toggleApproval}
            heading={heading(copy.greetings.title)}
          />
        )}
        {scene === "returned" && approved.length === 0 && (
          <NothingApproved
            business={business}
            locale={locale}
            onOpenGreetings={() => openStep("greetings")}
            heading={heading(copy.nothingApproved.title)}
          />
        )}
        {scene === "returned" && approved.length > 0 && (
          <ReturnedCustomers
            business={business}
            greeted={approved}
            locale={locale}
            onRestart={() => restart(businessId)}
            renderHeading={heading}
          />
        )}
      </main>

      {next && (
        <div className="sticky bottom-0 border-t border-(--line) bg-(--ground) transition-colors duration-700">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-8 lg:px-12">
            <ActionButton variant="quiet" onClick={goBack} className="-ml-2">
              {copy.back}
            </ActionButton>
            <ActionButton variant={next.isShortcut ? "quiet" : "solid"} onClick={next.run}>{next.label}</ActionButton>
          </div>
        </div>
      )}

      {scene === "lost" && (
        <footer className="mx-auto w-full max-w-7xl px-5 pb-6 sm:px-8 lg:px-12">
          <OfflineNote label={copy.offlineReady} />
        </footer>
      )}
    </div>
  );
}
