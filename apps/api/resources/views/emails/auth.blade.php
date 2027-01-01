<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $heading }}</title>
</head>
<body style="margin:0;padding:0;background-color:#f2f6fc;font-family:Tahoma,Arial,sans-serif;color:#172c4b;direction:rtl;text-align:right;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f2f6fc;">
        <tr><td align="center" style="padding:40px 16px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;">
                <tr><td style="padding:0 8px 22px;color:#245c9e;font-size:20px;font-weight:bold;">☁ &nbsp; فایل‌کلاد <span dir="ltr" style="font-size:10px;letter-spacing:2px;color:#7489a2;">FILECLOUD</span></td></tr>
                <tr><td style="background-color:#ffffff;border:1px solid #dce6f2;border-radius:16px;padding:36px 30px;">
                    <p style="margin:0 0 12px;color:#245c9e;font-size:12px;font-weight:bold;">حساب کاربری فایل‌کلاد</p>
                    <h1 style="margin:0 0 18px;color:#172c4b;font-size:22px;line-height:1.8;">{{ $heading }}</h1>
                    <p style="margin:0 0 26px;color:#536983;font-size:14px;line-height:2.1;">{{ $description }}</p>
                    <table role="presentation" cellspacing="0" cellpadding="0"><tr><td style="border-radius:10px;background-color:#245c9e;">
                        <a href="{{ $actionUrl }}" style="display:inline-block;padding:14px 25px;color:#ffffff;text-decoration:none;font-size:14px;font-weight:bold;">{{ $actionText }}</a>
                    </td></tr></table>
                    <p style="margin:24px 0 0;color:#536983;font-size:12px;line-height:2;">{{ $expiry }}</p>
                    <p style="margin:12px 0 0;color:#7489a2;font-size:12px;line-height:2;">{{ $notice }}</p>
                    <div style="margin-top:26px;border-top:1px solid #e8eef6;padding-top:20px;color:#7489a2;font-size:11px;line-height:2;">
                        اگر دکمه کار نمی‌کند، نشانی زیر را در مرورگر باز کنید:
                        <div dir="ltr" style="margin-top:8px;overflow-wrap:anywhere;word-break:break-all;text-align:left;"><a href="{{ $actionUrl }}" style="color:#245c9e;">{{ $actionUrl }}</a></div>
                    </div>
                </td></tr>
                <tr><td style="padding:22px 8px;color:#7489a2;font-size:11px;line-height:2;">فایل‌کلاد؛ خانه‌ای امن برای فایل‌های شما.</td></tr>
            </table>
        </td></tr>
    </table>
</body>
</html>
