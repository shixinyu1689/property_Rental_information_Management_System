import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "@/App";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("房屋租赁信息管理系统前端", () => {
  it("显示登录页核心文案", () => {
    render(<App />);

    expect(screen.getByText("房屋租赁信息管理系统")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "进入系统" })).toBeInTheDocument();
  });

  it("点击演示账号后可以自动填充管理员账号", async () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /管理员/ }));
    fireEvent.click(screen.getByRole("button", { name: "进入系统" }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/dashboard");
    });
  });
});
