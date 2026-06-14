import { createFileRoute } from "@tanstack/react-router";
import { EditProfile } from "#/features/profile/EditProfile";

export const Route = createFileRoute('/profile')({ component: EditProfile });
