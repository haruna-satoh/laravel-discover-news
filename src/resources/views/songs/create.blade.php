<!DOCTYPE html>
<html lang="ja">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta http-equiv="X-UA-Compatible" content="ie=edge">
        <title>Discover NEWS - 曲登録</title>
        <script src="https://cdn.tailwindcss.com"></script>
    </head>

    <body class="bg-gray-100 min-h-screen p-6">
        <header class="mb-8 text-center">
        <h1 class="text-3xl font-bold">Discover NEWS</h1>
        <h2 class="text-gray-600">曲登録</h2>

        </header>

        <form action="/songs" method="post">
            @csrf
            <p>タイトル</p>
            <input class="border p-2 w-full" type="text" name="title">

            <p>発売年</p>
            <input class="border p-2 w-full" type="text" name="year" id="">

            <p>発売月</p>
            <input class="border p-2 w-full" type="text" name="month" id="">

            <p>形態</p>
            <input class="border p-2 w-full" type="text" name="type" id="">

            <p>タグ</p>
            <input type="checkbox" name="tags[]" value="踊る">踊る
            <input type="checkbox" name="tags[]" value="再出発">再出発
            <input type="checkbox" name="tags[]" value="ライブ定番">ライブ定番
            <input type="checkbox" name="tags[]" value="ジャンプ">ジャンプ
            <input type="checkbox" name="tags[]" value="歌う">歌う
            <input type="checkbox" name="tags[]" value="応援">応援
            <input type="checkbox" name="tags[]" value="周年">周年
            <input type="checkbox" name="tags[]" value="PV">PV

            <p>発売時メンバー数</p>
            <select name="members" id="">
                <option value="">選択してください</option>
                <option value="9">9人</option>
                <option value="8">8人</option>
                <option value="6">6人</option>
                <option value="4">4人</option>
                <option value="3">3人</option>
            </select>

            <p>PVリンク</p>
            <input class="border p-2 w-full" type="text" name="youtube" id="">

            <p>曲の説明</p>
            <textarea class="border p-2 w-full" name="description" id="" cols="30" rows="10"></textarea>

            <button type="submit">登録する</button>
        </form>
    </body>
</html>