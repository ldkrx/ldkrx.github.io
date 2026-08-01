import { IconArrowLeft } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function BackButton() {
  return (
    <Button
      nativeButton={false}
      render={<Link to="/" />}
      variant="ghost"
      className="w-fit -ml-2.5!"
    >
      <IconArrowLeft data-icon="inline-start" />
      Back
    </Button>
  );
}
