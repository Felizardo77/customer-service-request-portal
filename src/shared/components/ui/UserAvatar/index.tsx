import { Avatar, AvatarFallback, AvatarImage } from "@/shared/shadcn/components/ui/avatar";
import { Skeleton } from "@/shared/shadcn/components/ui/skeleton";
import { twMerge } from "tailwind-merge";

interface UserAvatarProps {
  userName: string;
  userPicture?: string;
  isLoading?: boolean;
  className?: string;
}

export function UserAvatar({
  userName,
  userPicture,
  isLoading,
  className,
}: UserAvatarProps) {
  const getInitials = () => {
    if (!userName) return "";
    const nameArray = userName.split(" ");
    const firstAndLast = [nameArray[0], nameArray[nameArray.length - 1]];
    const initials = firstAndLast.reduce((acc, value) => {
      acc = acc + value.charAt(0);
      return acc;
    }, "");
    return initials;
  };

  const userInitials = getInitials();

  if (isLoading) {
    return <Skeleton className={twMerge("rounded-full", className)} />;
  }

  return (
    <Avatar className={className} title={userName}>
      <AvatarImage src={userPicture} alt={userName} />
      <AvatarFallback className="bg-primary text-white">
        {userInitials}
      </AvatarFallback>
    </Avatar>
  );
}
