import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../../App';
import { STORAGE_KEY } from '../../hooks/useStudyProgress';

describe('App integration tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.scrollTo = vi.fn();
  });

  it('renders dashboard hero, 30s quick-pick table, and navigates across modules', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: /Access to Clean Water/i })).toBeInTheDocument();
    expect(screen.getByText(/Bốc ý nhanh/i)).toBeInTheDocument();

    // Navigate to Vocab module and toggle Active Recall mask
    await user.click(screen.getByRole('button', { name: /Từ vựng & Paraphrase/i }));
    expect(screen.getByText('Safe drinking water')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Che tiếng Anh/i }));
    expect(screen.getAllByText(/Bấm để mở cụm tiếng Anh/i).length).toBe(34);

    // Switch to Flashcards and flip a card
    await user.click(screen.getByRole('tab', { name: /Flashcards/i }));
    const card = screen.getByRole('button', { name: /Mặt trước flashcard/i });
    await user.click(card);
    expect(card).toHaveClass('is-flipped');

    // Navigate to Structures module
    await user.click(screen.getByRole('button', { name: /12 Cấu trúc & Ghép câu/i }));
    expect(screen.getByText(/12 Khung cấu trúc câu Band 6.5/i)).toBeInTheDocument();

    // Navigate to Ideas PEEL module
    await user.click(screen.getByRole('button', { name: /Idea PEEL & Tranh luận/i }));
    expect(screen.getByText(/Ô nhiễm công nghiệp & nông nghiệp/i)).toBeInTheDocument();
  });

  it('grades the 5 original fill-in-the-blank questions and persists best score', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Điền từ & 8 Đề dạng Cam/i }));

    await user.type(screen.getByLabelText('Câu 1 chỗ trống 1'), 'industrial waste');
    await user.type(screen.getByLabelText('Câu 1 chỗ trống 2'), 'contaminate');
    await user.click(screen.getByRole('button', { name: 'Chấm bài' }));

    expect(screen.getByText(/Kết quả:\s*2\s*\/\s*8/i)).toBeInTheDocument();

    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
    expect(saved.quizStats?.originalBestScore).toBe(2);
    expect(saved.quizStats?.originalAttempts).toBe(1);
  });

  it('filters the 8 Cambridge prompts and opens one in the 40-min exam studio', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Điền từ & 8 Đề dạng Cam/i }));
    await user.click(screen.getByRole('tab', { name: /8 Đề dạng Cam/i }));

    expect(screen.getByText(/Đang hiển thị 8 \/ 8 đề/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Two-Part Question/i }));
    expect(screen.getByText(/Đang hiển thị 1 \/ 8 đề/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Luyện viết đề này/i }));
    expect(screen.getByText('40:00')).toBeInTheDocument();
    expect(screen.getByText(/Bộ quét lỗi tự động Band 6.5/i)).toBeInTheDocument();
  });
});
