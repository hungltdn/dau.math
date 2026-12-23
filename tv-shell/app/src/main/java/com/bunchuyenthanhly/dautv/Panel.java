package com.bunchuyenthanhly.dautv;

import android.content.Context;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.view.FocusFinder;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

/** One question over the game, with one or two big buttons for the remote. The first button has the focus. */
final class Panel extends FrameLayout {
    private static final int INK = 0xFF3B2354, SOFT = 0xFF6F5B86, ORANGE = 0xFFF26419, CREAM = 0xFFFFFAF0;
    private final TextView title, text;
    final Button first, second;

    Panel(Context c) {
        super(c);
        setBackgroundColor(0x99203050);
        setClickable(true);

        LinearLayout card = new LinearLayout(c);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setGravity(Gravity.CENTER_HORIZONTAL);
        card.setPadding(dp(40), dp(32), dp(40), dp(32));
        card.setBackground(round(CREAM, 28, 0, 0));
        addView(card, new LayoutParams(dp(560), LayoutParams.WRAP_CONTENT, Gravity.CENTER));

        title = label(c, 30, INK, true);
        text = label(c, 19, SOFT, false);
        card.addView(title);
        LinearLayout.LayoutParams tp = new LinearLayout.LayoutParams(-1, -2);
        tp.topMargin = dp(10);
        card.addView(text, tp);

        LinearLayout row = new LinearLayout(c);
        row.setGravity(Gravity.CENTER);
        row.setPadding(0, dp(26), 0, 0);
        card.addView(row, new LinearLayout.LayoutParams(-1, -2));
        first = button(c);
        second = button(c);
        LinearLayout.LayoutParams bp = new LinearLayout.LayoutParams(dp(210), dp(64));
        bp.setMargins(dp(10), 0, dp(10), 0);
        row.addView(first, bp);
        row.addView(second, new LinearLayout.LayoutParams(bp));
        setVisibility(GONE);
    }

    void show(int titleId, int textId, int firstId, Runnable onFirst, int secondId, Runnable onSecond) {
        title.setText(titleId);
        text.setText(textId);
        set(first, firstId, onFirst);
        set(second, secondId, onSecond);
        setVisibility(VISIBLE);
        bringToFront();
        first.requestFocus();
    }

    /** The arrows stay on the panel's buttons and never reach the game behind it. */
    @Override public View focusSearch(View from, int direction) {
        View to = FocusFinder.getInstance().findNextFocus(this, from, direction);
        return to == null ? from : to;
    }

    void hide() { setVisibility(GONE); }

    boolean isUp() { return getVisibility() == VISIBLE; }

    private static void set(Button b, int id, final Runnable r) {
        b.setText(id);
        b.setOnClickListener(new OnClickListener() { @Override public void onClick(View v) { r.run(); } });
    }

    private TextView label(Context c, int sp, int color, boolean bold) {
        TextView t = new TextView(c);
        t.setTextSize(android.util.TypedValue.COMPLEX_UNIT_DIP, sp);
        t.setTextColor(color);
        t.setGravity(Gravity.CENTER);
        if (bold) t.setTypeface(Typeface.DEFAULT_BOLD);
        return t;
    }

    /** The chosen button is filled orange with a white ring, so it is clear from the sofa. */
    private Button button(Context c) {
        final Button b = new Button(c);
        b.setAllCaps(false);
        b.setTextSize(android.util.TypedValue.COMPLEX_UNIT_DIP, 22);
        b.setTypeface(Typeface.DEFAULT_BOLD);
        b.setStateListAnimator(null);
        b.setFocusable(true);
        OnFocusChangeListener paint = new OnFocusChangeListener() {
            @Override public void onFocusChange(View v, boolean on) {
                b.setBackground(on ? round(ORANGE, 32, 4, 0xFFFFD9A8) : round(0xFFEFE6DA, 32, 0, 0));
                b.setTextColor(on ? Color.WHITE : INK);
                b.setScaleX(on ? 1.06f : 1f);
                b.setScaleY(on ? 1.06f : 1f);
            }
        };
        b.setOnFocusChangeListener(paint);
        paint.onFocusChange(b, false);
        return b;
    }

    private GradientDrawable round(int color, int radius, int stroke, int strokeColor) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(color);
        g.setCornerRadius(dp(radius));
        if (stroke > 0) g.setStroke(dp(stroke), strokeColor);
        return g;
    }

    private int dp(int v) { return Math.round(v * getResources().getDisplayMetrics().density); }
}
