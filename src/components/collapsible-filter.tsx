import { ReactNode, useEffect, useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { Button } from "./ui/button";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function CollapsibleFilter({
  title,
  children,
  tmp,
}: {
  title: string;
  children: ReactNode;
  tmp?: any;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    console.log("children", children);
    console.log("tmp", tmp);
  }, [open]);
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="w-full justify-between text-base font-normal hover:bg-transparent!"
        >
          {title}
          <ChevronDown
            className={cn(
              open && "rotate-180",
              "transition-transform ease-in-out duration-200"
            )}
          />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="flex flex-col gap-4 py-3">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}
