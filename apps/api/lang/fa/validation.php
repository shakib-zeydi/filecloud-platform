<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Validation Language Lines
    |--------------------------------------------------------------------------
    |
    | The following language lines contain the default error messages used by
    | the validator class. Some of these rules have multiple versions such
    | as the size rules. Feel free to tweak each of these messages here.
    |
    */

    'accepted' => 'فیلد :attribute باید پذیرفته شود.',
    'accepted_if' => 'وقتی مقدار :other برابر با :value است، فیلد :attribute باید پذیرفته شود.',
    'active_url' => 'فیلد :attribute باید یک نشانی اینترنتی معتبر باشد.',
    'after' => 'تاریخ فیلد :attribute باید بعد از :date باشد.',
    'after_or_equal' => 'تاریخ فیلد :attribute باید برابر با :date یا بعد از آن باشد.',
    'alpha' => 'فیلد :attribute فقط می‌تواند شامل حروف باشد.',
    'alpha_dash' => 'فیلد :attribute فقط می‌تواند شامل حروف، اعداد، خط تیره و زیرخط باشد.',
    'alpha_num' => 'فیلد :attribute فقط می‌تواند شامل حروف و اعداد باشد.',
    'any_of' => 'مقدار فیلد :attribute نامعتبر است.',
    'array' => 'فیلد :attribute باید یک آرایه باشد.',
    'array_keys' => 'فیلد :attribute فقط می‌تواند شامل این کلیدها باشد: :values.',
    'ascii' => 'فیلد :attribute فقط می‌تواند شامل حروف، اعداد و نمادهای تک‌بایتی باشد.',
    'base64' => 'فیلد :attribute باید یک رشتهٔ معتبر Base64 باشد.',
    'before' => 'تاریخ فیلد :attribute باید قبل از :date باشد.',
    'before_or_equal' => 'تاریخ فیلد :attribute باید برابر با :date یا قبل از آن باشد.',
    'between' => [
        'array' => 'فیلد :attribute باید بین :min تا :max مورد داشته باشد.',
        'file' => 'حجم فایل :attribute باید بین :min تا :max کیلوبایت باشد.',
        'numeric' => 'مقدار فیلد :attribute باید بین :min تا :max باشد.',
        'string' => 'فیلد :attribute باید بین :min تا :max نویسه داشته باشد.',
    ],
    'boolean' => 'مقدار فیلد :attribute باید درست یا نادرست باشد.',
    'can' => 'فیلد :attribute حاوی مقداری است که مجاز نیست.',
    'confirmed' => 'مقدار تأیید فیلد :attribute با مقدار اصلی مطابقت ندارد.',
    'contains' => 'یکی از مقادیر الزامی در فیلد :attribute وجود ندارد.',
    'current_password' => 'رمزعبور صحیح نمی‌باشد.',
    'date' => 'فیلد :attribute باید یک تاریخ معتبر باشد.',
    'date_equals' => 'تاریخ فیلد :attribute باید برابر با :date باشد.',
    'date_format' => 'فیلد :attribute باید با قالب :format مطابقت داشته باشد.',
    'decimal' => 'فیلد :attribute باید دقیقاً :decimal رقم اعشار داشته باشد.',
    'declined' => 'فیلد :attribute باید رد شود.',
    'declined_if' => 'وقتی مقدار :other برابر با :value است، فیلد :attribute باید رد شود.',
    'different' => 'مقادیر فیلدهای :attribute و :other باید متفاوت باشند.',
    'digits' => 'فیلد :attribute باید دقیقاً :digits رقم داشته باشد.',
    'digits_between' => 'فیلد :attribute باید بین :min تا :max رقم داشته باشد.',
    'dimensions' => 'ابعاد تصویر فیلد :attribute نامعتبر است.',
    'distinct' => 'فیلد :attribute دارای مقدار تکراری است.',
    'doesnt_contain' => 'فیلد :attribute نباید شامل هیچ‌یک از این موارد باشد: :values.',
    'doesnt_end_with' => 'فیلد :attribute نباید با هیچ‌یک از این موارد پایان یابد: :values.',
    'doesnt_start_with' => 'فیلد :attribute نباید با هیچ‌یک از این موارد شروع شود: :values.',
    'email' => 'فیلد :attribute باید یک نشانی ایمیل معتبر باشد.',
    'encoding' => 'فیلد :attribute باید با روش :encoding کدگذاری شده باشد.',
    'ends_with' => 'فیلد :attribute باید با یکی از این موارد پایان یابد: :values.',
    'enum' => ':attribute انتخاب‌شده نامعتبر است.',
    'exists' => ':attribute انتخاب‌شده نامعتبر است.',
    'extensions' => 'فایل فیلد :attribute باید یکی از این پسوندها را داشته باشد: :values.',
    'file' => 'فیلد :attribute باید یک فایل باشد.',
    'filled' => 'فیلد :attribute نباید خالی باشد.',
    'gt' => [
        'array' => 'فیلد :attribute باید بیش از :value مورد داشته باشد.',
        'file' => 'حجم فایل :attribute باید بیشتر از :value کیلوبایت باشد.',
        'numeric' => 'مقدار فیلد :attribute باید بیشتر از :value باشد.',
        'string' => 'فیلد :attribute باید بیش از :value نویسه داشته باشد.',
    ],
    'gte' => [
        'array' => 'فیلد :attribute باید دست‌کم :value مورد داشته باشد.',
        'file' => 'حجم فایل :attribute باید دست‌کم :value کیلوبایت باشد.',
        'numeric' => 'مقدار فیلد :attribute باید دست‌کم :value باشد.',
        'string' => 'فیلد :attribute باید دست‌کم :value نویسه داشته باشد.',
    ],
    'hex_color' => 'فیلد :attribute باید یک کد رنگ شانزده‌شانزدهی معتبر باشد.',
    'image' => 'فیلد :attribute باید یک تصویر باشد.',
    'in' => ':attribute انتخاب‌شده نامعتبر است.',
    'in_array' => 'مقدار فیلد :attribute باید در :other وجود داشته باشد.',
    'in_array_keys' => 'فیلد :attribute باید دست‌کم یکی از این کلیدها را داشته باشد: :values.',
    'integer' => 'فیلد :attribute باید یک عدد صحیح باشد.',
    'ip' => 'فیلد :attribute باید یک نشانی IP معتبر باشد.',
    'ipv4' => 'فیلد :attribute باید یک نشانی IPv4 معتبر باشد.',
    'ipv6' => 'فیلد :attribute باید یک نشانی IPv6 معتبر باشد.',
    'json' => 'فیلد :attribute باید یک رشتهٔ معتبر JSON باشد.',
    'list' => 'فیلد :attribute باید یک فهرست باشد.',
    'lowercase' => 'حروف فیلد :attribute باید کوچک باشند.',
    'lt' => [
        'array' => 'فیلد :attribute باید کمتر از :value مورد داشته باشد.',
        'file' => 'حجم فایل :attribute باید کمتر از :value کیلوبایت باشد.',
        'numeric' => 'مقدار فیلد :attribute باید کمتر از :value باشد.',
        'string' => 'فیلد :attribute باید کمتر از :value نویسه داشته باشد.',
    ],
    'lte' => [
        'array' => 'فیلد :attribute باید حداکثر :value مورد داشته باشد.',
        'file' => 'حجم فایل :attribute باید حداکثر :value کیلوبایت باشد.',
        'numeric' => 'مقدار فیلد :attribute باید حداکثر :value باشد.',
        'string' => 'فیلد :attribute باید حداکثر :value نویسه داشته باشد.',
    ],
    'mac_address' => 'فیلد :attribute باید یک نشانی MAC معتبر باشد.',
    'max' => [
        'array' => 'فیلد :attribute باید حداکثر :max مورد داشته باشد.',
        'file' => 'حجم فایل :attribute نباید بیشتر از :max کیلوبایت باشد.',
        'numeric' => 'مقدار فیلد :attribute نباید بیشتر از :max باشد.',
        'string' => 'فیلد :attribute نباید بیش از :max نویسه داشته باشد.',
    ],
    'max_digits' => 'فیلد :attribute نباید بیش از :max رقم داشته باشد.',
    'mimes' => 'فیلد :attribute باید فایلی از یکی از این نوع‌ها باشد: :values.',
    'mimetypes' => 'فیلد :attribute باید فایلی از یکی از این نوع‌ها باشد: :values.',
    'min' => [
        'array' => 'فیلد :attribute باید دست‌کم :min مورد داشته باشد.',
        'file' => 'حجم فایل :attribute باید دست‌کم :min کیلوبایت باشد.',
        'numeric' => 'مقدار فیلد :attribute باید دست‌کم :min باشد.',
        'string' => 'فیلد :attribute باید دست‌کم :min نویسه داشته باشد.',
    ],
    'min_digits' => 'فیلد :attribute باید دست‌کم :min رقم داشته باشد.',
    'missing' => 'فیلد :attribute نباید ارسال شود.',
    'missing_if' => 'وقتی مقدار :other برابر با :value است، فیلد :attribute نباید ارسال شود.',
    'missing_unless' => 'فیلد :attribute نباید ارسال شود، مگر اینکه مقدار :other برابر با :value باشد.',
    'missing_with' => 'اگر دست‌کم یکی از فیلدهای :values ارسال شود، فیلد :attribute نباید ارسال شود.',
    'missing_with_all' => 'اگر همهٔ فیلدهای :values ارسال شوند، فیلد :attribute نباید ارسال شود.',
    'multiple_of' => 'مقدار فیلد :attribute باید مضربی از :value باشد.',
    'not_in' => ':attribute انتخاب‌شده نامعتبر است.',
    'not_regex' => 'قالب فیلد :attribute نامعتبر است.',
    'numeric' => 'فیلد :attribute باید یک عدد باشد.',
    'password' => [
        'letters' => 'فیلد :attribute باید دست‌کم یک حرف داشته باشد.',
        'mixed' => 'فیلد :attribute باید دست‌کم یک حرف بزرگ و یک حرف کوچک داشته باشد.',
        'numbers' => 'فیلد :attribute باید دست‌کم یک رقم داشته باشد.',
        'symbols' => 'فیلد :attribute باید دست‌کم یک نماد داشته باشد.',
        'uncompromised' => ':attribute واردشده در یک رخداد نشت داده افشا شده است. لطفاً :attribute دیگری انتخاب کنید.',
    ],
    'present' => 'فیلد :attribute باید ارسال شود.',
    'present_if' => 'وقتی مقدار :other برابر با :value است، فیلد :attribute باید ارسال شود.',
    'present_unless' => 'فیلد :attribute باید ارسال شود، مگر اینکه مقدار :other برابر با :value باشد.',
    'present_with' => 'اگر دست‌کم یکی از فیلدهای :values ارسال شود، فیلد :attribute هم باید ارسال شود.',
    'present_with_all' => 'اگر همهٔ فیلدهای :values ارسال شوند، فیلد :attribute هم باید ارسال شود.',
    'prohibited' => 'فیلد :attribute باید خالی باشد یا ارسال نشود.',
    'prohibited_if' => 'وقتی مقدار :other برابر با :value است، فیلد :attribute باید خالی باشد یا ارسال نشود.',
    'prohibited_if_accepted' => 'اگر فیلد :other پذیرفته شود، فیلد :attribute باید خالی باشد یا ارسال نشود.',
    'prohibited_if_declined' => 'اگر فیلد :other رد شود، فیلد :attribute باید خالی باشد یا ارسال نشود.',
    'prohibited_unless' => 'فیلد :attribute باید خالی باشد یا ارسال نشود، مگر اینکه مقدار :other یکی از مقادیر :values باشد.',
    'prohibits' => 'اگر فیلد :attribute مقدار داشته باشد، فیلد :other باید خالی باشد یا ارسال نشود.',
    'regex' => 'قالب فیلد :attribute نامعتبر است.',
    'required' => 'وارد کردن فیلد :attribute الزامی است.',
    'required_array_keys' => 'فیلد :attribute باید شامل این کلیدها باشد: :values.',
    'required_if' => 'وقتی مقدار :other برابر با :value است، وارد کردن فیلد :attribute الزامی است.',
    'required_if_accepted' => 'اگر فیلد :other پذیرفته شود، وارد کردن فیلد :attribute الزامی است.',
    'required_if_declined' => 'اگر فیلد :other رد شود، وارد کردن فیلد :attribute الزامی است.',
    'required_unless' => 'وارد کردن فیلد :attribute الزامی است، مگر اینکه مقدار :other یکی از مقادیر :values باشد.',
    'required_with' => 'اگر دست‌کم یکی از فیلدهای :values مقدار داشته باشد، وارد کردن فیلد :attribute الزامی است.',
    'required_with_all' => 'اگر همهٔ فیلدهای :values مقدار داشته باشند، وارد کردن فیلد :attribute الزامی است.',
    'required_without' => 'اگر دست‌کم یکی از فیلدهای :values خالی باشد یا ارسال نشود، وارد کردن فیلد :attribute الزامی است.',
    'required_without_all' => 'اگر هیچ‌یک از فیلدهای :values مقدار نداشته باشند، وارد کردن فیلد :attribute الزامی است.',
    'same' => 'مقدار فیلد :attribute باید با مقدار فیلد :other یکسان باشد.',
    'size' => [
        'array' => 'فیلد :attribute باید دقیقاً :size مورد داشته باشد.',
        'file' => 'حجم فایل :attribute باید دقیقاً :size کیلوبایت باشد.',
        'numeric' => 'مقدار فیلد :attribute باید برابر با :size باشد.',
        'string' => 'فیلد :attribute باید دقیقاً :size نویسه داشته باشد.',
    ],
    'starts_with' => 'فیلد :attribute باید با یکی از این موارد شروع شود: :values.',
    'string' => 'فیلد :attribute باید یک رشتهٔ متنی باشد.',
    'timezone' => 'فیلد :attribute باید یک منطقهٔ زمانی معتبر باشد.',
    'unique' => 'مقدار :attribute قبلاً استفاده شده است.',
    'uploaded' => 'بارگذاری :attribute ناموفق بود.',
    'uppercase' => 'حروف فیلد :attribute باید بزرگ باشند.',
    'url' => 'فیلد :attribute باید یک نشانی اینترنتی معتبر باشد.',
    'ulid' => 'فیلد :attribute باید یک شناسهٔ ULID معتبر باشد.',
    'uuid' => 'فیلد :attribute باید یک شناسهٔ UUID معتبر باشد.',

    /*
    |--------------------------------------------------------------------------
    | Custom Validation Language Lines
    |--------------------------------------------------------------------------
    |
    | Here you may specify custom validation messages for attributes using the
    | convention "attribute.rule" to name the lines. This makes it quick to
    | specify a specific custom language line for a given attribute rule.
    |
    */

    'custom' => [
        'attribute-name' => [
            'rule-name' => 'پیام سفارشی',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Custom Validation Attributes
    |--------------------------------------------------------------------------
    |
    | The following language lines are used to swap our attribute placeholder
    | with something more reader friendly such as "E-Mail Address" instead
    | of "email". This simply helps us make our message more expressive.
    |
    */

    'attributes' => [
        'name' => 'نام و نام خانوادگی',
        'email' => 'آدرس ایمیل',
        'password' => 'رمزعبور',
        'password_confirmation' => 'تایید رمزعبور',
    ],

];
