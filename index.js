$(document).ready(function() {
    $('.filter-btn').on('click', function() {
        const category = $(this).data('filter');

        $('.filter-btn').removeClass('btn-primary').addClass('btn-secondary');
        $(this).removeClass('btn-secondary').addClass('btn-primary');

        if (category === 'all') {
            $('.product-card').fadeIn().removeClass('hidden');
        } else {
            $('.product-card').each(function() {
                if ($(this).data('category') === category) {
                    $(this).fadeIn().removeClass('hidden');
                } else {
                    $(this).fadeOut().addClass('hidden');
                }
            });
        }
    });
});
$(document).ready(function() {
    
    $('.filter-btn').on('click', function() {
        $('.filter-btn').removeClass('btn-primary active').addClass('btn-outline-primary');
        $(this).removeClass('btn-outline-primary').addClass('btn-primary active');

        const category = $(this).data('filter');
        
        if (category === 'all') {
            $('.product-item').fadeIn(300);
        } else {
            $('.product-item').hide();
            $('.product-item[data-category="' + category + '"]').fadeIn(300);
        }
    });

    $("#searchInput").on("keyup", function() {
        var value = $(this).val().toLowerCase();
        $("#product-list .product-item").filter(function() {
            const name = $(this).find('.view-details').data('name').toLowerCase();
            $(this).toggle(name.indexOf(value) > -1);
        });
    });

    $('.view-details').on('click', function() {
        const name = $(this).data('name');
        const price = $(this).data('price');
        const model = $(this).data('model');
        const img = $(this).data('img');

        $('#modalName').text(name);
        $('#modalPrice').text(price);
        $('#modalModel').text(model);
        $('#modalImg').attr('src', img);

        $('#productModal').modal('show');
    });
});