import { Link } from "react-router";
import { ChevronRightIcon } from "@/shared/components/icons/commonIcons";
import { Section } from "@/shared/components/layout/Section";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import type { SummaryProps } from "../types/props";

export function NeedsYou({ summary }: SummaryProps) {
  const needs = [
    {
      count: summary.failedJobCount,
      thing: "failed conversion",
      hint: "Look at what went wrong",
      path: APP_ROUTES.jobs,
    },
    {
      count: summary.reportedCommentCount,
      thing: "reported comment",
      hint: "Waiting for your call",
      path: APP_ROUTES.comments,
    },
    {
      count: summary.draftCount,
      thing: "unpublished draft",
      hint: "Finish them or leave them",
      path: APP_ROUTES.titles,
    },
  ].filter((need) => need.count > 0);

  return (
    <Section title="Needs you">
      {needs.length === 0 ? <p className="text-soft">Nothing is waiting on you.</p> : null}
      {needs.map((need) => (
        <Link
          key={need.path}
          to={need.path}
          className="grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-2 rounded-xl border-line px-2 py-3 not-first:border-t hover:bg-tile focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="font-display text-5xl/none">{need.count}</span>
          <span>
            <b className="block text-lg">{need.count === 1 ? need.thing : `${need.thing}s`}</b>
            <span className="text-sm text-soft">{need.hint}</span>
          </span>
          <ChevronRightIcon className="text-soft" />
        </Link>
      ))}
    </Section>
  );
}
