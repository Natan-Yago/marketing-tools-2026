document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('tools-grid');
    const modalOverlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('close-btn');
    const summaryTableBody = document.getElementById('summary-table-body');
    const totalCostElement = document.getElementById('total-cost');
    const annualCostElement = document.getElementById('annual-cost');

    // Function to calculate and update totals
    function updateTotals() {
        let totalCost = 0;
        const checkboxes = summaryTableBody.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach((checkbox, index) => {
            const row = checkbox.closest('tr');
            if (checkbox.checked) {
                row.classList.remove('deselected');
                const costMatch = toolsData[index].cost.match(/\$?([\d,]+(?:\.\d+)?)/);
                if (costMatch) {
                    totalCost += parseFloat(costMatch[1].replace(',', ''));
                }
            } else {
                row.classList.add('deselected');
            }
        });
        totalCostElement.textContent = '$' + totalCost.toLocaleString('en-US');
        annualCostElement.textContent = '$' + (totalCost * 12).toLocaleString('en-US');
        
        // Update select all checkbox state
        const allChecked = Array.from(checkboxes).every(cb => cb.checked);
        const someChecked = Array.from(checkboxes).some(cb => cb.checked);
        selectAllCheckbox.checked = allChecked;
        selectAllCheckbox.indeterminate = someChecked && !allChecked;
    }

    // Populate Summary Table
    toolsData.forEach((tool, index) => {
        const experimentalLabel = tool.experimental ? ' <span class="experimental-tag">Experimental</span>' : '';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="checkbox-col"><input type="checkbox" data-index="${index}" checked></td>
            <td><strong>${tool.name}</strong>${experimentalLabel}</td>
            <td>${tool.category}</td>
            <td>${tool.plan}</td>
            <td>${tool.cost}</td>
        `;
        
        // Add change listener to checkbox
        const checkbox = row.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', updateTotals);
        
        summaryTableBody.appendChild(row);
    });

    // Select All functionality
    const selectAllCheckbox = document.getElementById('select-all');
    selectAllCheckbox.addEventListener('change', () => {
        const checkboxes = summaryTableBody.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(cb => cb.checked = selectAllCheckbox.checked);
        updateTotals();
    });

    // Initialize totals on page load
    updateTotals();

    // Render Cards
    toolsData.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'card';
        const experimentalBadge = tool.experimental ? '<span class="experimental-tag">Experimental</span>' : '';
        card.innerHTML = `
            <div class="card-header">
                <div class="tool-name">${tool.name}</div>
                <span class="category-tag">${tool.category}</span>${experimentalBadge}
            </div>
            <div class="card-description">${tool.description}</div>
            <div class="card-cost">${tool.plan} • ${tool.cost}</div>
        `;
        
        card.addEventListener('click', () => openModal(tool));
        gridContainer.appendChild(card);
    });

    // Modal Functions
    function openModal(tool) {
        // Populate Modal Data
        document.getElementById('modal-title').textContent = tool.name + (tool.experimental ? ' (Experimental)' : '');
        document.getElementById('modal-category').textContent = tool.category;
        document.getElementById('modal-plan').textContent = tool.plan;
        document.getElementById('modal-link').href = tool.link;
        document.getElementById('modal-docs').href = tool.docs || tool.link;
        document.getElementById('modal-summary').textContent = tool.summary || tool.description;

        // Populate Features
        const featuresList = document.getElementById('modal-features');
        featuresList.innerHTML = '';
        tool.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
        });

        // Populate AI Features (if exists)
        const aiFeaturesSection = document.getElementById('modal-ai-features-section');
        const aiFeaturesList = document.getElementById('modal-ai-features');
        if (tool.aiFeatures && tool.aiFeatures.length > 0) {
            aiFeaturesSection.style.display = 'block';
            aiFeaturesList.innerHTML = '';
            tool.aiFeatures.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                aiFeaturesList.appendChild(li);
            });
        } else {
            aiFeaturesSection.style.display = 'none';
        }

        // Populate Marketing Impact
        const impactSection = document.getElementById('modal-impact-section');
        const impactList = document.getElementById('modal-impact');
        if (tool.marketingImpact && tool.marketingImpact.length > 0) {
            impactSection.style.display = 'block';
            impactList.innerHTML = '';
            tool.marketingImpact.forEach(impact => {
                const li = document.createElement('li');
                li.textContent = impact;
                impactList.appendChild(li);
            });
        } else {
            impactSection.style.display = 'none';
        }

        // Populate Pricing Table
        const pricingBody = document.getElementById('modal-pricing-body');
        pricingBody.innerHTML = '';
        if (tool.pricing && tool.pricing.length > 0) {
            tool.pricing.forEach(tier => {
                const row = document.createElement('tr');
                // Highlight recommended plan
                if (tool.plan.toLowerCase().includes(tier.plan.toLowerCase())) {
                    row.className = 'plan-recommended';
                }
                row.innerHTML = `
                    <td><strong>${tier.plan}</strong></td>
                    <td>${tier.cost}</td>
                    <td>${tier.details}</td>
                `;
                pricingBody.appendChild(row);
            });
        }

        // Show Modal
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Event Listeners for Closing
    closeBtn.addEventListener('click', closeModal);
    
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
});
