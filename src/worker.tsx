import { render, route } from "rwsdk/router";
import { defineApp } from "rwsdk/worker";

import { Document } from "@/app/Document";
import { setCommonHeaders } from "@/app/headers";
import { Home } from "@/app/pages/Home";
import { RiskAssessment } from "@/app/pages/RiskAssessment";

export type AppContext = {};

export default defineApp([
  setCommonHeaders(),
  ({ ctx }) => {
    // setup ctx here
    ctx;
  },
  route("/graftdemo", () =>
    Response.redirect("https://risk-assessment.slowscope.workers.dev/demo", 302)
  ),
  render(Document, [
    route("/", Home),
    route("/risk-assessment", RiskAssessment),
  ]),
]);
