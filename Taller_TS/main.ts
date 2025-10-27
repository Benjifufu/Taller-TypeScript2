import { data } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app')!;
    const row = document.createElement('div');
    row.className = 'row';

    const leftCol = document.createElement('div');
    leftCol.className = 'col-md-8';

    const rightCol = document.createElement('div');
    rightCol.className = 'col-md-4';

    const table = document.createElement('table');
    table.className = 'table table-hover';

    const thead = document.createElement('thead');
    thead.innerHTML = `
        <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Channel</th>
            <th scope="col">Seasons</th>
        </tr>
    `;
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    data.forEach(serie => {
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';

        tr.innerHTML = `
            <td>${serie.id}</td>
            <td><a href="${serie.url}" target="_blank" onclick="event.stopPropagation()">${serie.name}</a></td>
            <td>${serie.channel}</td>
            <td>${serie.seasons}</td>
        `;

        tr.addEventListener('click', () => {
            selectRow(tr);
            showDetail(serie);
        });

        tbody.appendChild(tr);
    });

    table.appendChild(tbody);

    const average = data.reduce((sum, serie) => sum + serie.seasons, 0) / data.length;
    const tfoot = document.createElement('tfoot');
    tfoot.innerHTML = `
        <tr>
            <td colspan="4">Seasons average: ${average.toFixed(2)}</td>
        </tr>
    `;
    table.appendChild(tfoot);

    leftCol.appendChild(table);

    const detailContainer = document.createElement('div');
    detailContainer.id = 'detail-container';
    rightCol.appendChild(detailContainer);

    row.appendChild(leftCol);
    row.appendChild(rightCol);
    app.appendChild(row);

    function showDetail(serie: any) {
        detailContainer.innerHTML = '';
        const card = document.createElement('div');
        card.className = 'card shadow-sm';

        const img = document.createElement('img');
        img.className = 'card-img-top';
        img.alt = serie.name;
        Object.assign(img.style, {
            objectFit: 'cover',
            maxHeight: '220px',
            width: '100%'
        });

        const loader = new Image();
        loader.onload = () => {
            img.src = serie.image;
        };
        loader.onerror = () => {
            img.src = 'https://via.placeholder.com/600x300?text=No+Image';
        };
        loader.src = serie.image;

        card.appendChild(img);

        const body = document.createElement('div');
        body.className = 'card-body';
        body.innerHTML = `
            <h5 class="card-title">${serie.name}</h5>
            <p class="card-text">${serie.description}</p>
            <a class="card-link" href="${serie.url}" target="_blank">${serie.url}</a>
        `;

        card.appendChild(body);
        detailContainer.appendChild(card);
    }

    let selectedRow: HTMLTableRowElement | null = null;
    function selectRow(tr: HTMLTableRowElement) {
        if (selectedRow) selectedRow.classList.remove('table-active');
        tr.classList.add('table-active');
        selectedRow = tr;
    }

    if (data.length > 0) {
        const firstRow = tbody.querySelector('tr') as HTMLTableRowElement;
        if (firstRow) {
            selectRow(firstRow);
            showDetail(data[0]);
        }
    }
});