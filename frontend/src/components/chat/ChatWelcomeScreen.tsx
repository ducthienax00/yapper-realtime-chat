import { MessageCircle } from "lucide-react";
import { SidebarInset } from "../ui/sidebar";
import ChatWindowHeader from "./ChatWindowHeader";

const ChatWelcomeScreen = () => {
  return (
    <SidebarInset className="flex w-full h-full bg-transparent">
      <ChatWindowHeader />
      <div className="flex bg-card border border-border/60 rounded-2xl flex-1 items-center justify-center shadow-soft">
        <div className="text-center px-6">
          <div className="size-20 mx-auto mb-5 bg-gradient-chat rounded-2xl flex items-center justify-center shadow-glow">
            <MessageCircle className="size-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-foreground">
            Chào mừng bạn đến với{" "}
            <span className="bg-gradient-chat bg-clip-text text-transparent">
              Yapper
            </span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto">
            Chọn một cuộc hội thoại ở danh sách bên trái để bắt đầu trò chuyện.
          </p>
        </div>
      </div>
    </SidebarInset>
  );
};

export default ChatWelcomeScreen;
