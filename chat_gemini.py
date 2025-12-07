# chat_gemini.py
import os
import time
import google.generativeai as genai
from dotenv import load_dotenv
os.environ["GRPC_VERBOSITY"] = "ERROR"
os.environ["GLOG_minloglevel"] = "2"

load_dotenv()  # load .env nếu có

API_KEY = os.getenv("GOOGLE_API_KEY")
if not API_KEY:
    raise SystemExit("Error: GOOGLE_API_KEY not set. Put it in .env or export as environment variable.")

# cấu hình client
genai.configure(api_key=API_KEY)

# chọn model (ví dụ): "gemini-1.5-flash" hoặc "gemini-1.5-pro"
MODEL_NAME = "gemini-1.5-flash"

def ask_gemini(prompt: str) -> str:
    """
    Gọi Gemini để sinh phản hồi đơn giản.
    Nếu thư viện thay đổi API, in response để debug.
    """
    try:
        model = genai.GenerativeModel(MODEL_NAME)
        resp = model.generate_content(prompt)
        # Thường response có text / content field; nếu khác hãy print(resp) để biết cấu trúc
        if hasattr(resp, "text"):
            return resp.text
        # fallback: convert to str
        return str(resp)
    except Exception as e:
        return f"[Lỗi khi gọi API] {e}"

def main():
    print("🤖 Chatbot Gemini (Tiếng Việt). Gõ 'exit' để thoát.\n")
    # simple conversation loop
    while True:
        user = input("Bạn: ").strip()
        if user.lower() in ("exit", "quit", "bye"):
            print("Chatbot: Tạm biệt bạn 👋")
            break

        # bạn có thể thêm 'system prompt' để điều chỉnh hành vi
        system_instruction = (
            "Bạn là trợ lý thân thiện, trả lời ngắn gọn, bằng tiếng Việt. "
            "Nếu không biết thì nói 'Mình không chắc, bạn có thể cung cấp thêm thông tin'."
        )
        full_prompt = system_instruction + "\n\nNgười dùng: " + user + "\nTrợ lý:"
        reply = ask_gemini(full_prompt)
        print("Chatbot:", reply, "\n")
        time.sleep(0.1)

if __name__ == "__main__":
    main()
