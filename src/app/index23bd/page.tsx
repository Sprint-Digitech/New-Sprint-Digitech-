import { Metadata } from "next";
import BodyClassSetter from "@/components/BodyClassSetter";

export const metadata: Metadata = {
  title: "Page has moved",
  description: "",
};

export default function Page() {
  return (
    <>
      <BodyClassSetter className="" bodyStyle="" />
      
      {/* Styles hoisted to head by React */}
      

      {/* Body content */}
      <div dangerouslySetInnerHTML={{ __html: "\n<a href=\"/index16e2.html?elementskit_template=footer-layout-3\"><h3>Click here...</h3></a>\n\n\n\n\n\n" }} />

      {/* Scripts */}
      
    </>
  );
}
