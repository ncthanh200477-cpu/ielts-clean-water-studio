import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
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

  it('switches to Intelligent Life topic, renders dashboard & 5-day plan, and persists activeTopic', async () => {
    const user = userEvent.setup();
    render(<App />);

    const sidebar = screen.getByRole('complementary', { name: /Thanh điều hướng chính/i });
    await user.click(within(sidebar).getByRole('button', { name: /Ngoài hành tinh/i }));

    expect(
      screen.getByRole('heading', { name: /Intelligent Life Forms on Other Planets/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/6\.1 Kế hoạch tự học 5 ngày/i)).toBeInTheDocument();
    expect(document.title).toMatch(/Intelligent Life Forms/i);

    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
    expect(saved.activeTopic).toBe('intelligent-life-forms');
  });

  it('supports Space 2-tier vocab masking/flipping and auto-grades Exercise 4 cloze 5/5', async () => {
    const user = userEvent.setup();
    render(<App />);

    const sidebar = screen.getByRole('complementary', { name: /Thanh điều hướng chính/i });
    await user.click(within(sidebar).getByRole('button', { name: /Ngoài hành tinh/i }));

    // Navigate to Space Vocab (2-tier), mask English phrases, then flip a flashcard
    await user.click(within(sidebar).getByRole('button', { name: /Từ vựng 2 tầng \(26\)/i }));
    await user.click(screen.getByRole('button', { name: /Che tiếng Anh/i }));
    expect(screen.getAllByText(/Bấm để mở cụm tiếng Anh/i).length).toBe(26);

    await user.click(screen.getByRole('tab', { name: /Flashcards/i }));
    const card = screen.getByRole('button', { name: /Mặt trước flashcard/i });
    await user.click(card);
    expect(card).toHaveClass('is-flipped');

    // Navigate to Space Practice Exercise 4 and fill all 5 blanks
    await user.click(within(sidebar).getByRole('button', { name: /4 Bài tập thực chiến/i }));
    await user.click(screen.getByRole('tab', { name: /Bài 4: Điền từ/i }));

    await user.type(screen.getByLabelText('Chỗ trống số 1'), 'long-term benefits');
    await user.type(screen.getByLabelText('Chỗ trống số 2'), 'push the boundaries');
    await user.type(screen.getByLabelText('Chỗ trống số 3'), 'everyday technologies');
    await user.type(screen.getByLabelText('Chỗ trống số 4'), 'habitable planet');
    await user.type(screen.getByLabelText('Chỗ trống số 5'), 'survival');
    await user.click(screen.getByRole('button', { name: 'Chấm bài' }));

    expect(screen.getByText(/Kết quả:\s*5\s*\/\s*5/i)).toBeInTheDocument();

    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
    expect(saved.spaceClozeBestScore).toBe(5);
  });
});
