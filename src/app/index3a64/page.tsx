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
      <div dangerouslySetInnerHTML={{ __html: "\n<a href=\"/indexf36f.html?elementskit_template=header-layout-3\"><h3>Click here...</h3></a>\n\n\n\n\n\n" }} />

      {/* Scripts */}
      
    </>
  );
}
