# API: Media

Entity: [entities/media.md](../entities/media.md).

---

### GET `media/sharik/:artikul`

|                  |                                                                                                                         |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Min role**     | Публично (без JWT)                                                                                                      |
| **Request**      | Path: `artikul` (encoded) · Query: `size` = `prev` \| `big`                                                             |
| **Response 200** | JPEG binary                                                                                                             |
| **Errors**       | 400, 404, 500                                                                                                           |
| **Mobile**       | Не service/fetch JSON — URL builders в `modules/arts/constants/art-image-url.ts`: `getSmallImageUrl` / `getBigImageUrl` |

Полный URL: `` `${SERVER_URL}media/sharik/${encodeURIComponent(artikul)}?size=prev|big` ``.
