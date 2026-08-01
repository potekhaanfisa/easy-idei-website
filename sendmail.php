<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Получение данных из запроса
$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    echo json_encode(['success' => false, 'message' => 'Нет данных']);
    exit;
}

// Настройки
$to = 'potekha.company@mail.ru'; // Основной email для заявок
$subject = '';
$message = '';
$headers = 'From: website@easyidei.ru' . "\r\n" .
           'Reply-To: website@easyidei.ru' . "\r\n" .
           'X-Mailer: PHP/' . phpversion();

if ($data['type'] === 'order') {
    // Обработка заказа
    $orderData = $data['data'];
    
    $subject = 'Новый заказ с сайта Легкие идеи';
    
    $message = "Новый заказ:\n\n";
    $message .= "Имя: " . $orderData['name'] . "\n";
    $message .= "Телефон: " . $orderData['phone'] . "\n";
    $message .= "Email: " . $orderData['email'] . "\n";
    $message .= "Комментарий: " . $orderData['comment'] . "\n\n";
    $message .= "Заказанные товары:\n";
    
    foreach ($orderData['items'] as $item) {
        $message .= "- " . $item['name'] . " (" . $item['quantity'] . " шт.) - " . 
                   number_format($item['price'] * $item['quantity'], 0, ',', ' ') . " руб.\n";
    }
    
    $message .= "\nОбщая сумма: " . number_format($orderData['total'], 0, ',', ' ') . " руб.\n";
    $message .= "\nДата заказа: " . date('d.m.Y H:i:s');
    
} elseif ($data['type'] === 'contact') {
    // Обработка формы обратной связи
    $contactData = $data['data'];
    
    $subject = 'Сообщение с сайта Легкие идеи';
    
    $message = "Новое сообщение с сайта:\n\n";
    $message .= "Имя: " . $contactData['name'] . "\n";
    $message .= "Email: " . $contactData['email'] . "\n";
    $message .= "Сообщение:\n" . $contactData['message'] . "\n";
    $message .= "\nДата отправки: " . date('d.m.Y H:i:s');
    
} else {
    echo json_encode(['success' => false, 'message' => 'Неизвестный тип запроса']);
    exit;
}

// Отправка email
$mailSent = mail($to, $subject, $message, $headers);

// Логирование (для отладки)
$logData = [
    'timestamp' => date('Y-m-d H:i:s'),
    'type' => $data['type'],
    'data' => $data['data'],
    'mail_sent' => $mailSent
];

file_put_contents('mail_log.txt', json_encode($logData, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE) . "\n\n", FILE_APPEND);

if ($mailSent) {
    echo json_encode(['success' => true, 'message' => 'Сообщение отправлено успешно']);
} else {
    echo json_encode(['success' => false, 'message' => 'Ошибка при отправке сообщения']);
}
?>